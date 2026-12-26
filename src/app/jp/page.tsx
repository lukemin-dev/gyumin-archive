import InternationalSummary from "@/components/InternationalSummary";
import { homeAlternates } from "@/components/SiteLayout";

const title = "イ・ギュミン";
const description = "全南大学コンピュータ工学科の学生です。クムホタイヤ、韓国生産技術研究院、Crosslinkでのインターンについてまとめました。";

export const metadata = {
  title,
  description,
  alternates: homeAlternates,
  openGraph: { title, description, url: "/jp", images: ["/opengraph-image.png"] },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <InternationalSummary locale="jp" />;
}
