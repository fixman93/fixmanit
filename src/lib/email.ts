import "server-only";
import { env } from "@/lib/env";

type SendArgs = {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: { email: string; name?: string };
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Sends a transactional email through the MailerSend REST API.
 * Returns false (never throws) when email is not configured or delivery fails,
 * so callers can store the data and degrade gracefully.
 */
export async function sendEmail({ to, subject, text, html, replyTo }: SendArgs): Promise<boolean> {
  const apiKey = env.mailerSendApiKey;
  const from = env.mailerSendFromEmail;
  if (!apiKey || !from) {
    console.warn("[email] MailerSend is not configured; skipping email.");
    return false;
  }
  try {
    const response = await fetch("https://api.mailersend.com/v1/email", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
      body: JSON.stringify({
        from: { email: from, name: env.mailerSendFromName },
        to: [{ email: to }],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(
        "[email] MailerSend responded with",
        response.status,
        await response.text().catch(() => ""),
      );
      return false;
    }
    return true;
  } catch (error) {
    console.error(
      "[email] MailerSend request failed:",
      error instanceof Error ? error.message : error,
    );
    return false;
  }
}
