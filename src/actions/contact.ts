"use server";

import { headers } from "next/headers";
import { connectDb } from "@/lib/db";
import { env } from "@/lib/env";
import { escapeHtml, sendEmail } from "@/lib/email";
import { getClientIp, hashIdentifier, rateLimit } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validation/contact";
import { siteConfig } from "@/lib/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ContactMessage } from "@/models/ContactMessage";

export type ContactResult =
  | { ok: true }
  | { ok: false; error: "validation"; fieldErrors: Record<string, string> }
  | { ok: false; error: "rate_limited" | "server" };

type Payload = {
  locale: string;
  values: unknown;
  /** Honeypot: must stay empty. */
  website?: string;
  /** Milliseconds since the form was rendered. */
  elapsedMs?: number;
};

const MIN_FILL_TIME_MS = 2500;

export async function submitContact(payload: Payload): Promise<ContactResult> {
  const locale = isLocale(payload.locale) ? payload.locale : "en";
  const t = getDictionary(locale);

  // Bots that fill the hidden field or submit instantly get a fake success.
  if (
    payload.website ||
    (typeof payload.elapsedMs === "number" && payload.elapsedMs < MIN_FILL_TIME_MS)
  ) {
    return { ok: true };
  }

  const parsed = contactSchema(t.contact.form.validation).safeParse(payload.values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, error: "validation", fieldErrors };
  }
  const data = parsed.data;

  try {
    await connectDb();
    const ipHash = hashIdentifier(await getClientIp());
    const [burst, hourly] = await Promise.all([
      rateLimit("contact-burst", ipHash, 3, 10 * 60),
      rateLimit("contact-hour", ipHash, 6, 60 * 60),
    ]);
    if (!burst.ok || !hourly.ok) return { ok: false, error: "rate_limited" };

    const userAgent = ((await headers()).get("user-agent") ?? "").slice(0, 300);
    const message = await ContactMessage.create({ ...data, locale, ipHash, userAgent });

    const to = env.contactNotificationEmail;
    if (to) {
      const typeLabel =
        t.contact.form.projectTypes.find((p) => p.value === data.projectType)?.label ??
        data.projectType;
      const budgetLabel =
        t.contact.form.budgets.find((b) => b.value === data.budget)?.label ?? data.budget;
      const rows: [string, string][] = [
        ["Name", data.name],
        ["Email", data.email],
        ["Company", data.company || "—"],
        ["Project type", typeLabel],
        ["Budget", budgetLabel],
        ["Language", locale],
      ];
      const delivered = await sendEmail({
        to,
        subject: `New enquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`,
        replyTo: { email: data.email, name: data.name },
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${data.message}\n\n— ${siteConfig.domain}/admin/messages`,
        html: `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px">${rows
          .map(
            ([k, v]) =>
              `<tr><td style="color:#5a6373">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join(
            "",
          )}</table><p style="font-family:system-ui,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(
          data.message,
        )}</p><p style="font-family:system-ui,sans-serif;font-size:12px;color:#5a6373">Open in admin: ${escapeHtml(
          `${siteConfig.url}/admin/messages/${message._id}`,
        )}</p>`,
      });
      if (delivered) await ContactMessage.updateOne({ _id: message._id }, { emailDelivered: true });
    }
    return { ok: true };
  } catch (error) {
    console.error("[contact] submission failed:", error instanceof Error ? error.message : error);
    return { ok: false, error: "server" };
  }
}
