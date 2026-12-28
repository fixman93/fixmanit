import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { defaultSettings } from "@/data/settings";
import { SiteSettings } from "@/models/SiteSettings";
import { AdminPage } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/user-forms";

export const metadata: Metadata = { title: "Site & SEO settings" };

export default async function SettingsPage() {
  await requireAdminPage("admin");
  await connectDb();
  const s = await SiteSettings.findOne({ key: "site" }).lean();
  const v = {
    ...defaultSettings,
    ...Object.fromEntries(
      Object.entries(s ?? {}).filter(
        ([k, val]) => k in defaultSettings && val !== null && val !== undefined,
      ),
    ),
  } as typeof defaultSettings;
  const e = process.env;
  return (
    <AdminPage
      title="Site & SEO settings"
      description="Company details, social profiles and search engine settings used across the website."
    >
      <SettingsForm
        v={v}
        envNotes={{
          ga: !!e.NEXT_PUBLIC_GA_ID,
          gtm: !!e.NEXT_PUBLIC_GTM_ID,
          gsc: !!e.GOOGLE_SITE_VERIFICATION,
          mail: !!(e.MAILERSEND_API_KEY && e.CONTACT_NOTIFICATION_EMAIL),
          blob: !!e.BLOB_READ_WRITE_TOKEN,
        }}
      />
    </AdminPage>
  );
}
