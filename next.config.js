/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets an open board tell when a newer deployment has gone live (lib/reloadOnNewDeploy.ts).
  env: {
    BUILD_DEPLOYMENT_ID: process.env.VERCEL_DEPLOYMENT_ID ?? 'local'
  },
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost'
      }
    ]
  }
};

module.exports = nextConfig;
