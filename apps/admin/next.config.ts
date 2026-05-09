import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@solorisk/ui", "@solorisk/utils"],
  images: {
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "via.placeholder.com" },
    ],
  },
};

export default nextConfig;
