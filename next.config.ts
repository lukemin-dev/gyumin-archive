import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
