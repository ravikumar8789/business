import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The demo pages read their HTML from content/demos at build time.
  outputFileTracingIncludes: { "/**": ["./content/demos/**"] },
};

export default nextConfig;
