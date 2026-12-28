import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";
import { AdminPage, Panel } from "@/components/admin/ui";
import { ChangePasswordForm, OwnProfileForm } from "@/components/admin/user-forms";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const me = await requireAdminPage();
  await connectDb();
  const u = await AdminUser.findById(me.id).lean();
  return (
    <AdminPage title="My account" description={`${me.email} · ${me.role}`}>
      <Panel title="Author profile">
        <OwnProfileForm
          profile={{
            name: u?.name ?? "",
            jobTitle: u?.jobTitle ?? "",
            bio: u?.bio ?? "",
            avatarUrl: u?.avatarUrl ?? "",
            linkedinUrl: u?.linkedinUrl ?? "",
          }}
        />
      </Panel>
      <Panel title="Change password" className="mt-6">
        <ChangePasswordForm />
      </Panel>
    </AdminPage>
  );
}
