import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { hasRole, requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { deleteMessage, setMessageStatus } from "@/actions/admin/messages";
import { ContactMessage } from "@/models/ContactMessage";
import { AdminPage, Panel } from "@/components/admin/ui";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";

export const metadata: Metadata = { title: "Message" };

export default async function MessagePage({ params }: PageProps<"/admin/messages/[id]">) {
  const user = await requireAdminPage("editor");
  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) notFound();
  await connectDb();
  // Opening a new message marks it as read.
  const message = await ContactMessage.findOneAndUpdate(
    { _id: id },
    [{ $set: { status: { $cond: [{ $eq: ["$status", "new"] }, "read", "$status"] } } }],
    { returnDocument: "after", lean: true, updatePipeline: true },
  );
  if (!message) notFound();
  const rows: [string, string][] = [
    ["Email", message.email],
    ["Company", message.company || "—"],
    ["Project type", message.projectType],
    ["Budget", message.budget],
    ["Language", message.locale],
    ["Received", message.createdAt.toLocaleString("en-GB")],
    ["Email notification", message.emailDelivered ? "Delivered" : "Not sent"],
  ];
  const statusButton = (status: string, label: string) => (
    <form action={setMessageStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button
        type="submit"
        className="border-line-strong hover:bg-surface-2 h-9 rounded-full border px-3.5 text-sm font-semibold"
      >
        {label}
      </button>
    </form>
  );
  return (
    <AdminPage
      title={message.name}
      description={message.company}
      actions={
        <>
          <a
            href={`mailto:${message.email}?subject=${encodeURIComponent("Re: your enquiry to FIXMAN")}`}
            className="bg-ink text-background dark:bg-accent dark:text-accent-ink inline-flex h-9 items-center rounded-full px-3.5 text-sm font-semibold"
          >
            Reply by email
          </a>
          {message.status !== "archived"
            ? statusButton("archived", "Archive")
            : statusButton("read", "Restore")}
          {statusButton("new", "Mark unread")}
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Message" className="lg:col-span-2">
          <p className="text-ink leading-relaxed whitespace-pre-wrap">{message.message}</p>
        </Panel>
        <Panel title="Details">
          <dl className="space-y-3 text-sm">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt className="text-muted">{k}</dt>
                <dd className="text-ink font-medium break-words">{v}</dd>
              </div>
            ))}
          </dl>
          {hasRole(user, "admin") ? (
            <form action={deleteMessage} className="border-line mt-6 border-t pt-4">
              <input type="hidden" name="id" value={id} />
              <ConfirmSubmit
                message="Permanently delete this message (e.g. for a GDPR erasure request)?"
                className="text-danger text-sm font-medium hover:underline"
              >
                Delete permanently
              </ConfirmSubmit>
            </form>
          ) : null}
        </Panel>
      </div>
    </AdminPage>
  );
}
