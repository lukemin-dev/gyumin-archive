import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 루트 레이아웃이 언어별로 나뉘어 있어서, 없는 주소의 404는 global-not-found.tsx가 맡습니다.
  experimental: { globalNotFound: true },
  // 예전 주소로 걸린 링크가 깨지지 않게 합니다.
  async redirects() {
    return [
      {
        source: "/projects/kitech-ai-vision-sorting",
        destination: "/projects/kitech-vision-plc-validation",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/lukemin-dev/**",
      },
    ],
  },
};

export default nextConfig;
