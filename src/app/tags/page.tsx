import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { CategoryTag } from "@/components/PostCard";

export const metadata: Metadata = {
  title: "태그 모아보기",
  description: "관심 있는 키워드로 글을 찾아보세요.",
  alternates: { canonical: "/tags" },
};

export default function TagsPage() {
  const tags = getAllTags();
  const posts = getAllPosts();

  return (
    <div className="shell pb-12 pt-6">
      <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-[11.5px] text-ink-mute">
        <Link href="/" className="hover:text-brand">홈</Link>
        <span aria-hidden="true" className="text-line">/</span>
        <span className="text-ink-soft" aria-current="page">태그</span>
      </nav>

      <header className="mt-5 border-b border-line pb-6">
        <h1 className="text-[27px] font-extrabold tracking-[-0.04em] text-ink sm:text-[32px]">태그 모아보기</h1>
        <p className="mt-2 text-[14px] leading-[1.75] text-ink-soft">
          키워드 {tags.length}개 · 글 {posts.length}편. 태그를 누르면 해당 글로 바로 이동합니다.
        </p>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map(({ tag, count }) => (
          <a
            key={tag}
            href={`#${encodeURIComponent(tag)}`}
            className="rounded-full border border-line px-3 py-1.5 text-[12.5px] font-semibold text-ink-soft hover:border-brand hover:text-brand"
          >
            #{tag} <span className="ml-1 text-[10.5px] text-ink-mute">{count}</span>
          </a>
        ))}
      </div>

      <div className="mt-10 space-y-10">
        {tags.map(({ tag }) => {
          const items = posts.filter((p) => p.tags.includes(tag));
          return (
            <section key={tag} id={tag} className="scroll-mt-28">
              <h2 className="text-[17px] font-extrabold text-ink">#{tag}</h2>
              <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
                {items.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/posts/${post.slug}`} className="group flex items-center gap-3 px-4 py-3">
                      <CategoryTag category={post.category} />
                      <span className="line-clamp-2 text-[13.5px] font-semibold text-ink group-hover:text-brand">
                        {post.title}
                      </span>
                      <span className="ml-auto shrink-0 text-[11px] text-ink-mute">{post.date}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
