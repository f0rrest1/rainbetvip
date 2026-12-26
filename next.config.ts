import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // News files are read at request time, so ship them with the server code
  outputFileTracingIncludes: {
    '/**': ['./content/news/*.md'],
  },
  // Let Next.js automatically handle NEXT_PUBLIC_ variables
};

export default nextConfig;
