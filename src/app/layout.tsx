import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const siteUrl = "https://gyumin-archive.vercel.app";
const siteTitle = "이규민 포트폴리오";
const siteDescription =
  "금호타이어, 한국생산기술연구원, 일본 Crosslink에서 인턴으로 한 일과 수업·개인 프로젝트를 정리했습니다.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: siteTitle,
  authors: [{ name: "이규민", url: siteUrl }],
  creator: "이규민",
  alternates: {
    canonical: "/",
    languages: {
      "ko-KR": "/",
      "en-US": "/en",
      "ja-JP": "/jp",
    },
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  keywords: ["이규민", "Gyumin Lee", "전남대학교", "컴퓨터공학", "백엔드", "PostgreSQL", "Java", "Python"],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: siteTitle,
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "BQ413X8nbm4_arZBeDcGxtp7xi-pVK_WhRVhGZvvmm4",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "이규민",
      alternateName: "Gyumin Lee",
      url: siteUrl,
      email: "mailto:lgmlgm227@naver.com",
      sameAs: ["https://github.com/lukemin-dev"],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "전남대학교",
      },
      knowsLanguage: ["Korean", "Japanese", "English"],
    },
    {
      "@type": "WebSite",
      name: siteTitle,
      url: siteUrl,
      description: siteDescription,
      inLanguage: ["ko-KR", "en-US", "ja-JP"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a href="#main-content" className="skip-link">
          본문으로 바로가기
        </a>
        <Header />
        <main
          id="main-content"
          className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-6 py-10 sm:py-14"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
