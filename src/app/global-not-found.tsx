import SiteLayout, { siteMetadata } from "@/components/SiteLayout";
import NotFound from "./(ko)/not-found";

export const metadata = siteMetadata;

export default function GlobalNotFound() {
  return (
    <SiteLayout lang="ko">
      <NotFound />
    </SiteLayout>
  );
}
