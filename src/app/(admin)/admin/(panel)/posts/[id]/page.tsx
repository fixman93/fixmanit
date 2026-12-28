import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Types } from "mongoose";
import { hasRole, requireAdminPage } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { getEditorOptions } from "@/lib/admin/queries";
import { deletePost } from "@/actions/admin/posts";
import { BlogPost } from "@/models/BlogPost";
import { AdminPage, PostStatusBadge } from "@/components/admin/ui";
import { PostEditor, type PostFormValues } from "@/components/admin/post-editor";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({ params }: PageProps<"/admin/posts/[id]">) {
  const user = await requireAdminPage();
  const { id } = await params;
  if (!Types.ObjectId.isValid(id)) notFound();
  await connectDb();
  const post = await BlogPost.findById(id).lean();
  if (!post) notFound();
  const isEditor = hasRole(user, "editor");
  if (!isEditor && String(post.author) !== user.id) notFound();
  const options = await getEditorOptions();

  const initial: PostFormValues = {
    id,
    locale: post.locale,
    translationKey: post.translationKey ?? "",
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? "",
    content: post.content ?? "",
    featuredImageUrl: post.featuredImage?.url ?? "",
    featuredImageAlt: post.featuredImage?.alt ?? "",
    categoryId: post.category ? String(post.category) : "",
    tagIds: (post.tags ?? []).map(String),
    newTags: "",
    authorId: String(post.author),
    status: post.status,
    publishedAt: post.publishedAt ? post.publishedAt.toISOString() : "",
    seoTitle: post.seoTitle ?? "",
    seoDescription: post.seoDescription ?? "",
    canonicalUrl: post.canonicalUrl ?? "",
    ogImage: post.ogImage ?? "",
    ogTitle: post.ogTitle ?? "",
    ogDescription: post.ogDescription ?? "",
    twitterTitle: post.twitterTitle ?? "",
    twitterDescription: post.twitterDescription ?? "",
    noIndex: !!post.noIndex,
    noFollow: !!post.noFollow,
  };
  const canDelete = isEditor || post.status === "draft";

  return (
    <AdminPage
      title={post.title}
      description={`Last updated ${post.updatedAt.toLocaleString("en-GB")}`}
      actions={
        <div className="flex items-center gap-3">
          <PostStatusBadge status={post.status} publishedAt={post.publishedAt} />
          {post.status === "published" ? (
            <a
              href={`/${post.locale}/blog/${post.slug}`}
              target="_blank"
              rel="noopener"
              className="text-accent text-sm font-medium hover:underline"
            >
              View live
            </a>
          ) : null}
          {canDelete ? (
            <form action={deletePost}>
              <input type="hidden" name="id" value={id} />
              <ConfirmSubmit
                message="Delete this post permanently? This cannot be undone."
                className="text-danger text-sm font-medium hover:underline"
              >
                Delete
              </ConfirmSubmit>
            </form>
          ) : null}
        </div>
      }
    >
      <PostEditor
        key={post.updatedAt.toISOString()}
        initial={initial}
        {...options}
        canPublish={isEditor}
      />
    </AdminPage>
  );
}
