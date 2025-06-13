import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: process.env.NEXT_API_PROTOCOL as "http" | "https",
        hostname: process.env.NEXT_API_HOST || "localhost",
        port: process.env.NEXT_API_PORT,
        pathname: process.env.NEXT_API_PATH,
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
