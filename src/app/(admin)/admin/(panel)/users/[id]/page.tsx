import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";
import { AdminPage } from "@/components/admin/ui";
import { EditUserForm } from "@/components/admin/user-forms";

export const metadata: Metadata = { title: "Edit user" };

export default async function EditUserPage({ params }: PageProps<"/admin/users/[id]">) {
  await requireAdminPage("admin");
  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) notFound();
  await connectDb();
  const u = await AdminUser.findById(id).lean();
  if (!u) notFound();
  return (
    <AdminPage title={u.name} description={u.email}>
      <div className="rounded-card border-line bg-surface border p-5">
        <EditUserForm
          id={id}
          role={u.role}
          active={u.active ?? true}
          profile={{
            name: u.name,
            jobTitle: u.jobTitle ?? "",
            bio: u.bio ?? "",
            avatarUrl: u.avatarUrl ?? "",
            linkedinUrl: u.linkedinUrl ?? "",
          }}
        />
      </div>
    </AdminPage>
  );
}
