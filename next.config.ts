import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder case-study covers from Unsplash (swap for real /public images later).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
