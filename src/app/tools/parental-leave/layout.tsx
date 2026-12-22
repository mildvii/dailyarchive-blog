import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "육아휴직·육아기 근로시간 단축 급여 계산기",
  description: "월 통상임금과 휴직 개월 수를 넣으면 육아휴직 급여 월별 표와 총액, 단축 전후 근로시간으로 육아기 근로시간 단축 급여를 계산합니다. 고용보험법 시행령 기준.",
  alternates: { canonical: "/tools/parental-leave" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
