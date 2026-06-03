import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://digital.harappa-daigaku.jp";

export const metadata: Metadata = {
  title: "デジタル原っぱ大学 第1期 — 思考と実装の距離をゼロにする",
  description: "「思考」と「実装」の距離を、ゼロにする。逗子と南房総をつなぐ、AIと共創する原っぱ。",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "デジタル原っぱ大学 第1期 — 思考と実装の距離をゼロにする",
    description: "「思考」と「実装」の距離を、ゼロにする。逗子と南房総をつなぐ、AIと共創する原っぱ。",
    url: siteUrl,
    siteName: "デジタル原っぱ大学",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/images/cohort00-event-2.jpg",
        width: 1620,
        height: 1080,
        alt: "デジタル原っぱ大学",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "デジタル原っぱ大学 第1期 — 思考と実装の距離をゼロにする",
    description: "「思考」と「実装」の距離を、ゼロにする。逗子と南房総をつなぐ、AIと共創する原っぱ。",
    images: ["/images/cohort00-event-2.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: "N9Fa6qsi7Ww_kP7F0M8on1W0WxBQWpLqHoweJsVtLTY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
