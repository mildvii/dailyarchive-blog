import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * robots.txt 는 크롤링을 막지 않습니다.
 * 색인 여부는 각 페이지의 meta robots(noindex, follow)로 제어합니다.
 * (크롤링을 막으면 noindex 지시를 읽지 못해 오히려 URL 이 색인될 수 있습니다.)
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
