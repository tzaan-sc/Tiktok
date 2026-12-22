import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@tiktok/shared'],
  reactStrictMode: true,
};

export default nextConfig;
