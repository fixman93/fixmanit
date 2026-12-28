import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { deleteCategory } from "@/actions/admin/taxonomy";
import { BlogCategory } from "@/models/BlogCategory";
import { BlogPost } from "@/models/BlogPost";
import { AdminPage, EmptyState, Panel } from "@/components/admin/ui";
import { CategoryForm } from "@/components/admin/category-form";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";

export const metadata: Metadata = { title: "Categories" };

export default async function CategoriesPage() {
  await requireAdminPage("editor");
  await connectDb();
  const [categories, counts] = await Promise.all([
    BlogCategory.find().sort({ order: 1, slug: 1 }).lean(),
    BlogPost.aggregate<{ _id: unknown; n: number }>([
      { $group: { _id: "$category", n: { $sum: 1 } } },
    ]),
  ]);
  const countOf = new Map(counts.map((c) => [String(c._id), c.n]));
  return (
    <AdminPage
      title="Categories"
      description="Categories group articles and get their own crawlable archive pages."
    >
      <Panel title="New category">
        <CategoryForm />
      </Panel>
      <div className="mt-6 space-y-4">
        {categories.length ? (
          categories.map((c) => (
            <details key={String(c._id)} className="rounded-card border-line bg-surface border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                <span>
                  <span className="text-ink font-semibold">{c.name?.en}</span>
                  {c.name?.sl ? <span className="text-muted"> / {c.name.sl}</span> : null}
                  <span className="text-muted ml-2 text-xs">/{c.slug}</span>
                </span>
                <span className="text-muted text-xs">
                  {countOf.get(String(c._id)) ?? 0} posts · Edit
                </span>
              </summary>
              <div className="border-line border-t p-5">
                <CategoryForm
                  values={{
                    id: String(c._id),
                    slug: c.slug,
                    nameEn: c.name?.en ?? "",
                    nameSl: c.name?.sl ?? "",
                    descriptionEn: c.description?.en ?? "",
                    descriptionSl: c.description?.sl ?? "",
                    order: c.order ?? 0,
                  }}
                />
                <form action={deleteCategory} className="border-line mt-4 border-t pt-4">
                  <input type="hidden" name="id" value={String(c._id)} />
                  <ConfirmSubmit
                    message="Delete this category? Posts keep existing but lose the category."
                    className="text-danger text-sm font-medium hover:underline"
                  >
                    Delete category
                  </ConfirmSubmit>
                </form>
              </div>
            </details>
          ))
        ) : (
          <EmptyState>No categories yet.</EmptyState>
        )}
      </div>
    </AdminPage>
  );
}
