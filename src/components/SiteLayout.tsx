import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/app/globals.css";

const siteUrl = "https://gyumin-archive.vercel.app";
const siteTitle = "이규민 포트폴리오";
const siteDescription =
  "금호타이어, 한국생산기술연구원, 일본 Crosslink에서 인턴으로 한 일과 수업·개인 프로젝트를 정리했습니다.";
const siteImage = { url: "/opengraph-image.png", type: "image/png", width: 1200, height: 630, alt: siteTitle };

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: siteTitle,
  authors: [{ name: "이규민", url: siteUrl }],
  creator: "이규민",
  alternates: {
    // "./"는 지금 페이지의 주소입니다. "/"로 두면 모든 페이지의 대표 주소가 첫 화면이 됩니다.
    canonical: "./",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  keywords: ["이규민", "Gyumin Lee", "전남대학교", "컴퓨터공학", "백엔드", "PostgreSQL", "Java", "Python"],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "./",
    siteName: siteTitle,
    locale: "ko_KR",
    type: "website",
    images: [siteImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [siteImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "BQ413X8nbm4_arZBeDcGxtp7xi-pVK_WhRVhGZvvmm4",
  },
};

// 같은 내용을 다른 언어로 볼 수 있는 페이지는 /, /en, /jp뿐이라 이 셋에만 씁니다.
export const homeAlternates: Metadata["alternates"] = {
  ...siteMetadata.alternates,
  languages: {
    "ko-KR": "/",
    "en-US": "/en",
    "ja-JP": "/jp",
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

// 언어마다 있는 루트 레이아웃(src/app/(ko), en, jp)이 함께 쓰는 틀입니다.
export default function SiteLayout({
  lang,
  children,
}: Readonly<{
  lang: "ko" | "en" | "ja";
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang} className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a href="#main-content" lang="ko" className="skip-link">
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
