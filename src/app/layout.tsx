import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "my-Youtober — 충동 매매를 강제로 멈추는 규율 도우미",
  description:
    "매매내역 CSV만 올리면 손실 한도 도달 시 강제 알림·쿨타임, 3분 복기 일지, 승률·MDD 통계가 자동으로 완성됩니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
