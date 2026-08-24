import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/:locale(ar|en|jpn|fr)',
        destination: '/dashboard',
      },
      {
        source: '/:locale(ar|en|jpn|fr)/:path*',
        destination: '/:path*',
      },
    ];
  },
};

export default nextConfig;
