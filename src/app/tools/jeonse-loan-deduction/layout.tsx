import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "전세자금대출 소득공제 계산기",
  description: "전세자금대출 연 원리금 상환액과 청약통장 납입액을 넣으면 합산 한도 400만 원 적용 후 소득공제액과 예상 절세액을 계산합니다. 국세청 연말정산 안내 기준.",
  alternates: { canonical: "/tools/jeonse-loan-deduction" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
