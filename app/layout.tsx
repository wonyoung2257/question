import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "구술 모의 테스트",
  description: "JEJUair 구술 모의 테스트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}

