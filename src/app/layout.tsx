import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { Header, Footer } from "@/components/Header";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} | ${site.tagline}`,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.editor.name, url: `${site.url}/about` }],
  creator: site.editor.name,
  publisher: site.brand,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${site.url}/rss.xml` },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.brand,
    title: `${site.brand} | ${site.tagline}`,
    description: site.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: site.brand }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} | ${site.tagline}`,
    description: site.description,
    images: ["/og-image.png"],
  },
  /**
   * info.dailyarchive.co.kr 은 메인 도메인(dailyarchive.co.kr) 보호를 위해
   * 검색 색인에서 격리해 운영합니다. (config/site.ts 의 indexing 값)
   * 네이버 블로그에서 들어오는 방문자는 그대로 볼 수 있고,
   * 구글 검색 결과에는 노출되지 않습니다.
   */
  robots: site.indexing.allowGoogleIndex
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      }
    : {
        index: false,
        follow: true,
        googleBot: { index: false, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      },
  category: "finance",
  formatDetection: { telephone: false, address: false, email: false },
  other: {
    "google-adsense-account": site.adsensePublisherId,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B5A4A",
  width: "device-width",
  initialScale: 1,
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  alternateName: site.nameEn,
  url: site.url,
  description: site.description,
  inLanguage: "ko",
  publisher: {
    "@type": "Organization",
    name: site.brand,
    url: site.url,
    email: site.contactEmail,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.lang}>
      <head>
        {/* 애드센스 로더 — 루트 head 에서 한 번만 불러옵니다 */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsensePublisherId}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-paper font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-white"
        >
          본문으로 바로가기
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
