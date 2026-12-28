import type { Metadata } from "next";
import Link from "next/link";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";
import { AdminPage, Panel, Table, Td, Th } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { CreateUserForm } from "@/components/admin/user-forms";

export const metadata: Metadata = { title: "Users & authors" };

export default async function UsersPage() {
  await requireAdminPage("admin");
  await connectDb();
  const users = await AdminUser.find().sort({ createdAt: 1 }).lean();
  return (
    <AdminPage
      title="Users & authors"
      description="There is no public registration: admins create accounts here. Every user is also an article author."
    >
      <Table>
        <thead>
          <tr>
            <Th>Name</Th>
            <Th>Email</Th>
            <Th>Role</Th>
            <Th>Status</Th>
            <Th>Last sign-in</Th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={String(u._id)}>
              <Td>
                <Link
                  href={`/admin/users/${u._id}`}
                  className="text-ink hover:text-accent font-semibold"
                >
                  {u.name}
                </Link>
              </Td>
              <Td>{u.email}</Td>
              <Td className="capitalize">{u.role}</Td>
              <Td>
                {u.active ? (
                  <Badge tone="success">Active</Badge>
                ) : (
                  <Badge tone="danger">Disabled</Badge>
                )}
              </Td>
              <Td>{u.lastLoginAt ? u.lastLoginAt.toLocaleString("en-GB") : "—"}</Td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Panel title="Add user" className="mt-6">
        <CreateUserForm />
      </Panel>
    </AdminPage>
  );
}
