import Link from "next/link";
import { categories, site } from "@/config/site";
import { getPopular } from "@/lib/posts";
import { CategoryTag } from "@/components/PostCard";
import { tight } from "@/lib/text";

export function PopularBox({ limit = 5, compact = false }: { limit?: number; compact?: boolean }) {
  const posts = getPopular(limit);
  return (
    <section aria-labelledby="popular-heading" className="rounded-2xl border border-line bg-paper p-4 sm:p-5">
      <div className="flex items-baseline justify-between">
        <h2 id="popular-heading" className="text-[13px] font-extrabold tracking-[-0.01em] text-ink">
          인기 글 TOP {limit}
        </h2>
        <span className="text-[10.5px] text-ink-mute">지금 많이 읽는</span>
      </div>
      <ol className="mt-3 space-y-3">
        {posts.map((post, i) => (
          <li key={post.slug}>
            <Link href={`/posts/${post.slug}`} className="group flex gap-3">
              <span className="mt-0.5 w-4 shrink-0 text-[13px] font-extrabold tabular-nums text-brand/40">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className={`text-[13px] font-semibold leading-[1.5] text-ink group-hover:text-brand ${compact ? "line-clamp-2" : ""}`}>
                  {tight(post.title)}
                </p>
                <p className="mt-0.5 text-[10.5px] text-ink-mute">{post.readingMinutes}분 읽기</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CategoryBox() {
  return (
    <section aria-labelledby="category-heading" className="rounded-2xl border border-line bg-paper p-4 sm:p-5">
      <h2 id="category-heading" className="text-[13px] font-extrabold tracking-[-0.01em] text-ink">
        카테고리
      </h2>
      <ul className="mt-3 space-y-1">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/category/${cat.slug}`}
              className="flex items-center justify-between rounded-lg px-2 py-2 text-[13px] font-semibold text-ink-soft transition-colors hover:bg-surface hover:text-brand"
            >
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                {cat.name}
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EditorNote() {
  return (
    <section className="rounded-2xl bg-brand p-4 text-white sm:p-5">
      <p className="kicker text-white/60">편집 원칙</p>
      <p className="mt-2 text-[13px] font-semibold leading-[1.6]">
        숫자는 공식 자료로, 조건은 법령·공고로 확인합니다.
      </p>
      <p className="mt-2 text-[11.5px] leading-[1.7] text-white/75">
        글마다 확인 날짜와 출처를 남기고, 제도가 바뀌면 본문과 갱신일을 함께 고칩니다.
      </p>
      <Link href="/about" className="mt-3 inline-flex text-[11.5px] font-semibold text-white underline decoration-white/40 underline-offset-4">
        편집 원칙 보기 →
      </Link>
    </section>
  );
}

export function ArticleAside({ children }: { children?: React.ReactNode }) {
  return (
    <div className="space-y-6">
      {children}
      <PopularBox limit={5} compact />
      <CategoryBox />
      <div className="rounded-2xl border border-line bg-surface/70 p-4">
        <p className="kicker text-ink-mute">구독</p>
        <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-soft">
          새 글이 올라오면 RSS로 받아볼 수 있습니다.
        </p>
        <Link href="/rss.xml" className="mt-2 inline-block text-[12px] font-semibold text-brand hover:underline">
          {site.url.replace("https://", "")}/rss.xml
        </Link>
      </div>
    </div>
  );
}

export function RelatedTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <div className="mt-8 flex flex-wrap items-center gap-1.5 border-t border-line pt-5">
      {tags.map((tag) => (
        <Link
          key={tag}
          href={`/tags#${encodeURIComponent(tag)}`}
          className="rounded-full border border-line px-2.5 py-1 text-[11.5px] text-ink-soft hover:border-brand hover:text-brand"
        >
          #{tag}
        </Link>
      ))}
    </div>
  );
}

export function CategoryChips() {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <CategoryTag key={cat.slug} category={cat.slug} />
      ))}
    </div>
  );
}
