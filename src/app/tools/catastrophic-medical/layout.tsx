import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "재난적 의료비 지원액 체커",
  description: "가구원 수와 소득 구간, 본인부담 의료비를 넣으면 재난적 의료비 예상 지원액 범위와 퇴원일 기준 신청 기한을 확인합니다. 국민건강보험공단 기준.",
  alternates: { canonical: "/tools/catastrophic-medical" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
