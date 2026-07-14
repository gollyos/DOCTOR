import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  typescript: {
    // Allow build even with type errors during development
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
