import type { Metadata } from "next";
import Link from "next/link";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { escapeRegExp } from "@/lib/utils";
import { ContactMessage } from "@/models/ContactMessage";
import { AdminPage, AdminPagination, EmptyState, Table, Td, Th } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { Input, Select } from "@/components/ui/form";

export const metadata: Metadata = { title: "Messages" };
const PER_PAGE = 25;

export default async function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  await requireAdminPage("editor");
  const sp = await searchParams;
  const status =
    sp.status === "new" || sp.status === "read" || sp.status === "archived" ? sp.status : "";
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const filter: Record<string, unknown> = status ? { status } : { status: { $ne: "archived" } };
  if (q) {
    const rx = { $regex: escapeRegExp(q), $options: "i" };
    filter.$or = [{ name: rx }, { email: rx }, { company: rx }];
  }
  await connectDb();
  const [messages, total] = await Promise.all([
    ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * PER_PAGE)
      .limit(PER_PAGE)
      .lean(),
    ContactMessage.countDocuments(filter),
  ]);
  const href = (p: number) => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    if (p > 1) params.set("page", String(p));
    return `/admin/messages${params.size ? `?${params}` : ""}`;
  };
  return (
    <AdminPage title="Messages" description="Enquiries submitted through the contact form.">
      {sp.deleted ? (
        <p role="status" className="bg-success/10 text-success mb-4 rounded-xl px-4 py-3 text-sm">
          Message deleted.
        </p>
      ) : null}
      <form method="get" role="search" className="mb-5 grid gap-3 sm:grid-cols-[1fr_12rem_auto]">
        <Input
          name="q"
          defaultValue={q}
          placeholder="Search name, email or company"
          aria-label="Search messages"
          className="h-10"
        />
        <Select name="status" defaultValue={status} aria-label="Status" className="h-10">
          <option value="">Inbox (new + read)</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="archived">Archived</option>
        </Select>
        <button
          type="submit"
          className="bg-ink text-background dark:bg-accent dark:text-accent-ink h-10 rounded-full px-5 text-sm font-semibold"
        >
          Filter
        </button>
      </form>
      {messages.length ? (
        <Table>
          <thead>
            <tr>
              <Th>From</Th>
              <Th>Project type</Th>
              <Th>Budget</Th>
              <Th>Status</Th>
              <Th>Received</Th>
            </tr>
          </thead>
          <tbody>
            {messages.map((m) => (
              <tr key={String(m._id)} className={m.status === "new" ? "font-semibold" : ""}>
                <Td>
                  <Link href={`/admin/messages/${m._id}`} className="text-ink hover:text-accent">
                    {m.name}
                  </Link>
                  <div className="text-muted text-xs font-normal">{m.company || m.email}</div>
                </Td>
                <Td>{m.projectType}</Td>
                <Td>{m.budget}</Td>
                <Td>
                  {m.status === "new" ? (
                    <Badge tone="accent">New</Badge>
                  ) : m.status === "read" ? (
                    <Badge>Read</Badge>
                  ) : (
                    <Badge>Archived</Badge>
                  )}
                </Td>
                <Td className="whitespace-nowrap">{m.createdAt.toLocaleString("en-GB")}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <EmptyState>No messages.</EmptyState>
      )}
      <AdminPagination
        page={page}
        totalPages={Math.max(1, Math.ceil(total / PER_PAGE))}
        hrefFor={href}
      />
    </AdminPage>
  );
}
