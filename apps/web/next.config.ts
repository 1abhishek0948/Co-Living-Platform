import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    const internalApiUrl = process.env.INTERNAL_API_URL ?? "http://127.0.0.1:4000";

    return [
      {
        source: "/api-proxy/:path*",
        destination: `${internalApiUrl}/:path*`
      }
    ];
  }
};

export default nextConfig;
