import "server-only";
import { connectDb } from "@/lib/db";
import { BlogCategory } from "@/models/BlogCategory";
import { BlogTag } from "@/models/BlogTag";
import { AdminUser } from "@/models/AdminUser";

export async function getEditorOptions() {
  await connectDb();
  const [categories, tags, authors] = await Promise.all([
    BlogCategory.find().sort({ order: 1, slug: 1 }).lean(),
    BlogTag.find().sort({ name: 1 }).lean(),
    AdminUser.find({ active: true }).select("name").sort({ name: 1 }).lean(),
  ]);
  return {
    categories: categories.map((c) => ({
      id: String(c._id),
      name: c.name?.en || c.name?.sl || c.slug,
    })),
    tags: tags.map((t) => ({ id: String(t._id), name: t.name })),
    authors: authors.map((a) => ({ id: String(a._id), name: a.name })),
  };
}
