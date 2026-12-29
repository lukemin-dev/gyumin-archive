import InternationalSummary from "@/components/InternationalSummary";
import { homeAlternates } from "@/components/SiteLayout";

const title = "Gyumin Lee";
const description = "Computer Engineering student at Chonnam National University. Internships at Kumho Tire, the Korea Institute of Industrial Technology, and Crosslink in Japan.";

export const metadata = {
  title,
  description,
  alternates: homeAlternates,
  openGraph: { title, description, url: "/en", images: ["/opengraph-image.png"] },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <InternationalSummary locale="en" />;
}
