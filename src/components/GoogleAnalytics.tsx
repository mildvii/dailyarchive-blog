import Script from "next/script";
import { site } from "@/config/site";

/**
 * Google Analytics 4 — 루트 레이아웃에서 한 번만 불러옵니다.
 * 측정 ID는 데일리아카이브 공통 속성(G-5TZCW4WPWS)이라
 * star / jp / info 세 사이트 방문이 같은 GA4 계정에 쌓입니다.
 */
export function GoogleAnalytics() {
  if (!site.gaMeasurementId) return null;
  return (
    <>
      <Script
        async
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${site.gaMeasurementId}`}
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${site.gaMeasurementId}');
        `}
      </Script>
    </>
  );
}
