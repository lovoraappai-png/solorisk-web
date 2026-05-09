import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@solorisk/ui", "@solorisk/utils"],
  images: {
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "via.placeholder.com" },
      { hostname: "lh3.googleusercontent.com" },
      { hostname: "cvvwgxioeubakkilbkhp.supabase.co" },
    ],
  },
};

export default nextConfig;
