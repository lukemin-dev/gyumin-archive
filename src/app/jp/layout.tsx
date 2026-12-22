import SiteLayout, { siteMetadata } from "@/components/SiteLayout";

export const metadata = siteMetadata;

export default function JapaneseLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="ja">{children}</SiteLayout>;
}
