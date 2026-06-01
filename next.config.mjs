/** @type {import('next').NextConfig} */

// Backend API origin. Locally defaults to the Express server on :4000.
// In production (Vercel), set the BACKEND_URL env var to your Render backend URL.
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:4000';

const nextConfig = {
  reactStrictMode: false,

  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
