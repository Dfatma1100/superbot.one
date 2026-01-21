import type { NextConfig } from "next";

// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'uploads.superbot.works',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig

export default nextConfig;
