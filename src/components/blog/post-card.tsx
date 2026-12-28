import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { PostSummary } from "@/data/blog";
import { localePath } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function PostCard({
  locale,
  post,
  minRead,
}: {
  locale: Locale;
  post: PostSummary;
  minRead: string;
}) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={localePath(locale, `/blog/${post.slug}`)}
        className="rounded-card flex h-full flex-col"
      >
        <div className="rounded-card border-line bg-surface-2 relative aspect-[16/10] overflow-hidden border">
          {post.featuredImage ? (
            <Image
              src={post.featuredImage.url}
              alt={post.featuredImage.alt || post.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <div aria-hidden className="bg-grid absolute inset-0 flex items-end p-5">
              <span className="em-serif text-ink/80 text-2xl leading-tight">
                {post.category?.name ?? "FIXMAN"}
              </span>
            </div>
          )}
        </div>
        <div className="text-muted mt-5 flex items-center gap-2 text-xs">
          {post.category ? (
            <span className="text-accent font-semibold">{post.category.name}</span>
          ) : null}
          {post.category ? <span aria-hidden>·</span> : null}
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
          <span aria-hidden>·</span>
          <span>
            {post.readingTime} {minRead}
          </span>
        </div>
        <h3 className="text-ink group-hover:text-accent mt-3 text-xl leading-snug font-semibold">
          {post.title}
        </h3>
        {post.excerpt ? (
          <p className="text-muted mt-2 line-clamp-3 leading-relaxed">{post.excerpt}</p>
        ) : null}
      </Link>
    </article>
  );
}
