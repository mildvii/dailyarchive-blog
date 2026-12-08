import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { categoryBySlug, type CategorySlug } from "@/config/site";
import { renderMarkdown, type TocItem } from "@/lib/markdown";

export type KeyNumber = { label: string; value: string };
export type FaqItem = { q: string; a: string };
export type SourceItem = { label: string; url?: string };

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO 날짜 (YYYY-MM-DD) */
  date: string;
  updated?: string;
  category: CategorySlug;
  tags: string[];
  author: string;
  featured: boolean;
  popular: boolean;
  /** 3줄 요약 */
  summary: string[];
  /** 핵심 숫자 2~4개 */
  keyNumbers: KeyNumber[];
  faq: FaqItem[];
  sources: SourceItem[];
  /** 본문 글자 수 (공백·마크다운 기호 제외) */
  charCount: number;
  readingMinutes: number;
};

export type Post = PostMeta & {
  content: string;
  htmlParts: string[];
  html: string;
  toc: TocItem[];
  prev: PostMeta | null;
  next: PostMeta | null;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

/** 공백과 마크다운 기호를 뺀 글자 수 — 분량 기준(1,500~2,200자)을 재는 데 쓴다 */
function countChars(markdown: string): number {
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#>*_`\-|:]/g, "")
    .replace(/\s/g, "").length;
}

function readingMinutes(chars: number): number {
  return Math.max(1, Math.round(chars / 450));
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((v) => String(v)).filter(Boolean);
}

function normalizeFrontmatter(data: Record<string, unknown>, slug: string): PostMeta {
  const category = String(data.category ?? "") as CategorySlug;
  if (!categoryBySlug[category]) {
    throw new Error(`[posts] ${slug}: 알 수 없는 카테고리 "${String(data.category)}"`);
  }
  for (const key of ["title", "description", "date"] as const) {
    if (!data[key]) throw new Error(`[posts] ${slug}: ${key} 는 필수입니다.`);
  }
  const keyNumbers = Array.isArray(data.keyNumbers)
    ? (data.keyNumbers as Record<string, unknown>[]).map((item) => ({
        label: String(item.label ?? ""),
        value: String(item.value ?? ""),
      }))
    : [];
  const faq = Array.isArray(data.faq)
    ? (data.faq as Record<string, unknown>[]).map((item) => ({
        q: String(item.q ?? ""),
        a: String(item.a ?? ""),
      }))
    : [];
  const sources = Array.isArray(data.sources)
    ? (data.sources as Record<string, unknown>[]).map((item) => ({
        label: String(item.label ?? ""),
        url: item.url ? String(item.url) : undefined,
      }))
    : [];

  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date: String(data.date),
    updated: data.updated ? String(data.updated) : undefined,
    category,
    tags: toStringArray(data.tags),
    author: String(data.author ?? "데일리살림 편집부"),
    featured: Boolean(data.featured),
    popular: Boolean(data.popular),
    summary: toStringArray(data.summary).slice(0, 3),
    keyNumbers: keyNumbers.slice(0, 4),
    faq,
    sources,
    charCount: 0,
    readingMinutes: 1,
  };
}

type Entry = { meta: PostMeta; content: string };

let cache: { posts: Entry[]; bySlug: Map<string, Post> } | null = null;

function load(): { posts: Entry[]; bySlug: Map<string, Post> } {
  if (cache) return cache;

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"));

  const posts: Entry[] = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const meta = normalizeFrontmatter(data, slug);
    meta.charCount = countChars(content);
    meta.readingMinutes = readingMinutes(meta.charCount);
    return { meta, content };
  });

  // 최신 글이 먼저
  posts.sort((a, b) => (a.meta.date < b.meta.date ? 1 : a.meta.date > b.meta.date ? -1 : 0));

  const bySlug = new Map<string, Post>();
  posts.forEach((entry, i) => {
    const rendered = renderMarkdown(entry.content);
    bySlug.set(entry.meta.slug, {
      ...entry.meta,
      content: entry.content,
      htmlParts: rendered.parts,
      html: rendered.html,
      toc: rendered.toc,
      prev: posts[i + 1]?.meta ?? null,
      next: posts[i - 1]?.meta ?? null,
    });
  });

  cache = { posts, bySlug };
  return cache;
}

export function getAllPosts(): PostMeta[] {
  return load().posts.map((entry) => entry.meta);
}

export function getAllSlugs(): string[] {
  return load().posts.map((entry) => entry.meta.slug);
}

export function getPost(slug: string): Post | null {
  return load().bySlug.get(slug) ?? null;
}

export function getPostsByCategory(category: CategorySlug): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getFeatured(): PostMeta {
  const posts = getAllPosts();
  return posts.find((p) => p.featured) ?? posts[0];
}

/** 인기 글: 편집자가 표시한 popular 글을 먼저, 나머지는 최신순 */
export function getPopular(limit = 5): PostMeta[] {
  const posts = getAllPosts();
  const marked = posts.filter((p) => p.popular);
  const rest = posts.filter((p) => !p.popular);
  return [...marked, ...rest].slice(0, limit);
}

/** 관련 글: 같은 카테고리 → 최신순, 부족하면 다른 카테고리로 채움 */
export function getRelated(post: PostMeta, limit = 6): PostMeta[] {
  const posts = getAllPosts().filter((p) => p.slug !== post.slug);
  const same = posts.filter((p) => p.category === post.category);
  const others = posts.filter((p) => p.category !== post.category);
  return [...same, ...others].slice(0, limit);
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ko"));
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y}년 ${m}월 ${d}일`;
}

export function formatDateShort(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}월 ${d}일`;
}
