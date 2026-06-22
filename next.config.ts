import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.rankraze.ca",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "assets.rankraze.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
