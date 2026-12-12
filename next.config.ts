import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Earlier links used /gym/... and /cafe/...; send them to /websites.
  async redirects() {
    return [
      { source: "/gym", destination: "/websites", permanent: true },
      { source: "/cafe", destination: "/websites", permanent: true },
      { source: "/gym/:slug", destination: "/websites/:slug", permanent: true },
      { source: "/cafe/:slug", destination: "/websites/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
