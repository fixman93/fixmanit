import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { deleteTag } from "@/actions/admin/taxonomy";
import { BlogTag } from "@/models/BlogTag";
import { AdminPage, EmptyState, Panel } from "@/components/admin/ui";
import { TagForm } from "@/components/admin/tag-form";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";

export const metadata: Metadata = { title: "Tags" };

export default async function TagsPage() {
  await requireAdminPage("editor");
  await connectDb();
  const tags = await BlogTag.find().sort({ name: 1 }).lean();
  return (
    <AdminPage
      title="Tags"
      description="Tags connect related articles and power the related-articles section."
    >
      <Panel title="New tag">
        <TagForm />
      </Panel>
      <div className="mt-6">
        {tags.length ? (
          <ul className="divide-line rounded-card border-line bg-surface divide-y border">
            {tags.map((t) => (
              <li key={String(t._id)} className="flex flex-wrap items-start gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <TagForm id={String(t._id)} name={t.name} slug={t.slug} />
                </div>
                <form action={deleteTag}>
                  <input type="hidden" name="id" value={String(t._id)} />
                  <ConfirmSubmit
                    message="Delete this tag? It will be removed from all posts."
                    className="text-danger mt-2 text-sm font-medium hover:underline"
                  >
                    Delete
                  </ConfirmSubmit>
                </form>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState>No tags yet. Tags can also be created from the post editor.</EmptyState>
        )}
      </div>
    </AdminPage>
  );
}
