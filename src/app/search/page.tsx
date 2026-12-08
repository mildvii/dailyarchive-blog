import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { SearchClient } from "./SearchClient";

export const metadata: Metadata = {
  title: "글 검색",
  description: "제목·요약·태그로 데일리살림의 글을 찾아보세요.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  const items = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: post.category,
    tags: post.tags,
    date: post.date,
  }));

  return (
    <div className="shell max-w-[820px] pb-14 pt-6">
      <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-[11.5px] text-ink-mute">
        <Link href="/" className="hover:text-brand">홈</Link>
        <span aria-hidden="true" className="text-line">/</span>
        <span className="text-ink-soft" aria-current="page">검색</span>
      </nav>

      <header className="mt-5">
        <h1 className="text-[27px] font-extrabold tracking-[-0.04em] text-ink sm:text-[32px]">글 검색</h1>
        <p className="mt-2 text-[14px] leading-[1.75] text-ink-soft">
          제목과 요약, 태그에서 찾습니다. 띄어쓰기 없이 입력해도 결과가 나옵니다.
        </p>
      </header>

      <div className="mt-6">
        <SearchClient items={items} />
      </div>
    </div>
  );
}
