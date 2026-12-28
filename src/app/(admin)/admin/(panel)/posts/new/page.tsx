import type { Metadata } from "next";
import { hasRole, requireAdminPage } from "@/lib/auth/dal";
import { getEditorOptions } from "@/lib/admin/queries";
import { AdminPage } from "@/components/admin/ui";
import { PostEditor, type PostFormValues } from "@/components/admin/post-editor";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  const user = await requireAdminPage();
  const options = await getEditorOptions();
  const initial: PostFormValues = {
    locale: "en",
    translationKey: "",
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    featuredImageUrl: "",
    featuredImageAlt: "",
    categoryId: "",
    tagIds: [],
    newTags: "",
    authorId: user.id,
    status: "draft",
    publishedAt: "",
    seoTitle: "",
    seoDescription: "",
    canonicalUrl: "",
    ogImage: "",
    ogTitle: "",
    ogDescription: "",
    twitterTitle: "",
    twitterDescription: "",
    noIndex: false,
    noFollow: false,
  };
  return (
    <AdminPage title="New post">
      <PostEditor initial={initial} {...options} canPublish={hasRole(user, "editor")} />
    </AdminPage>
  );
}
