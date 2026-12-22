import type { MetadataRoute } from "next";
import { categories, site } from "@/config/site";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const staticPages = ["", "/about", "/privacy", "/terms", "/contact", "/tags", "/search", "/tools", "/tools/parental-leave", "/tools/jeonse-loan-deduction", "/tools/catastrophic-medical"];

  return [
    ...staticPages.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date("2026-12-08T08:00:00+09:00"),
      changeFrequency: path === "" ? ("daily" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.5,
    })),
    ...categories.map((cat) => ({
      url: `${site.url}/category/${cat.slug}`,
      lastModified: new Date("2026-12-08T08:00:00+09:00"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/posts/${post.slug}`,
      lastModified: new Date(`${post.updated ?? post.date}T08:00:00+09:00`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
