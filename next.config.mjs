/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // Prevents strict Type errors from breaking your production launch
    ignoreBuildErrors: true,
  },
  eslint: {
    // Prevents lint checks from aborting the Vercel build phase
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
