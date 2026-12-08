import Link from "next/link";
import { categoryBySlug } from "@/config/site";
import { formatDateShort, type PostMeta } from "@/lib/posts";
import { Cover } from "@/components/Cover";
import { tight } from "@/lib/text";

export function CategoryTag({
  category,
  className = "",
  solid = false,
}: {
  category: PostMeta["category"];
  className?: string;
  solid?: boolean;
}) {
  const cat = categoryBySlug[category];
  return (
    <span
      className={`chip ${className}`}
      style={
        solid
          ? { backgroundColor: cat.color, color: "#fff" }
          : { backgroundColor: cat.tint, color: cat.color }
      }
    >
      {cat.name}
    </span>
  );
}

export function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-ink-mute">
      <span>{formatDateShort(post.date)}</span>
      <span aria-hidden="true" className="text-line">
        ·
      </span>
      <span>{post.readingMinutes}분 읽기</span>
      <span aria-hidden="true" className="text-line">
        ·
      </span>
      <span>{post.charCount.toLocaleString("ko-KR")}자</span>
    </div>
  );
}

/** 홈 히어로 — 가장 최근 대표 글 */
export function FeatureCard({ post }: { post: PostMeta }) {
  const cat = categoryBySlug[post.category];
  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="grid gap-5 sm:grid-cols-[1fr_1.12fr] sm:items-stretch sm:gap-8">
        <Cover post={post} size="lg" className="aspect-[16/10] w-full sm:aspect-auto sm:h-full sm:min-h-[280px]" />
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2">
            <CategoryTag category={post.category} />
            <span className="kicker" style={{ color: cat.color }}>
              TOP STORY
            </span>
          </div>
          <h2 className="mt-3 text-[24px] font-extrabold leading-[1.3] tracking-[-0.035em] text-ink group-hover:text-brand sm:text-[29px]">
            {tight(post.title)}
          </h2>
          <p className="mt-3 line-clamp-3 text-[14.5px] leading-[1.75] text-ink-soft">{post.description}</p>
          <div className="mt-5">
            <PostMetaLine post={post} />
          </div>
        </div>
      </article>
    </Link>
  );
}

/** 기본 카드 */
export function PostCard({ post, className = "" }: { post: PostMeta; className?: string }) {
  return (
    <Link href={`/posts/${post.slug}`} className={`group block ${className}`}>
      <article>
        <Cover post={post} className="aspect-[16/9] w-full" />
        <div className="mt-3">
          <CategoryTag category={post.category} />
          <h3 className="mt-2 text-[16.5px] font-bold leading-[1.45] tracking-[-0.02em] text-ink group-hover:text-brand">
            {tight(post.title)}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.6] text-ink-soft">{post.description}</p>
          <div className="mt-2.5">
            <PostMetaLine post={post} />
          </div>
        </div>
      </article>
    </Link>
  );
}

/** 목록형 (커버 작게) */
export function PostRow({ post }: { post: PostMeta }) {
  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="flex gap-4 border-b border-line py-4 last:border-0">
        <Cover post={post} size="sm" className="h-[74px] w-[104px] shrink-0" />
        <div className="min-w-0">
          <CategoryTag category={post.category} />
          <h3 className="mt-1.5 line-clamp-2 text-[15px] font-bold leading-[1.45] text-ink group-hover:text-brand">
            {tight(post.title)}
          </h3>
          <div className="mt-1.5">
            <PostMetaLine post={post} />
          </div>
        </div>
      </article>
    </Link>
  );
}
