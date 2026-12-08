"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { categoryBySlug, type CategorySlug } from "@/config/site";

export type SearchItem = {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  tags: string[];
  date: string;
};

function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, "");
}

export function SearchClient({ items }: { items: SearchItem[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return items;
    return items.filter((item) => {
      const haystack = normalize(
        [item.title, item.description, item.tags.join(" "), categoryBySlug[item.category].name].join(" "),
      );
      return q.split("+").every((token) => haystack.includes(token));
    });
  }, [items, query]);

  return (
    <div>
      <label className="relative block">
        <span className="sr-only">글 검색</span>
        <svg
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m16.5 16.5 4 4" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="예: 연말정산, 전기요금, ISA"
          className="h-12 w-full rounded-xl border border-line bg-paper pl-11 pr-4 text-[14px] text-ink placeholder:text-ink-mute focus:border-brand focus:outline-none"
          // eslint-disable-next-line jsx-a11y/no-autofocus
          autoFocus
        />
      </label>

      <p className="mt-3 text-[12px] text-ink-mute">
        {query ? `'${query}' 검색 결과 ${results.length}편` : `전체 ${items.length}편`}
      </p>

      <ul className="mt-4 divide-y divide-line rounded-2xl border border-line">
        {results.map((item) => (
          <li key={item.slug}>
            <Link href={`/posts/${item.slug}`} className="group block px-4 py-4 sm:px-5">
              <div className="flex items-center gap-2">
                <span
                  className="chip"
                  style={{
                    backgroundColor: categoryBySlug[item.category].tint,
                    color: categoryBySlug[item.category].color,
                  }}
                >
                  {categoryBySlug[item.category].name}
                </span>
                <span className="text-[11px] text-ink-mute">{item.date}</span>
              </div>
              <p className="mt-1.5 text-[15px] font-bold leading-[1.5] text-ink group-hover:text-brand">{item.title}</p>
              <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.6] text-ink-soft">{item.description}</p>
            </Link>
          </li>
        ))}
      </ul>

      {results.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-line p-8 text-center text-[13px] text-ink-mute">
          일치하는 글이 없습니다. 다른 키워드로 검색해 보세요.
        </p>
      )}
    </div>
  );
}
