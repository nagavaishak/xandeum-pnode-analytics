import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow HTTP requests to external endpoints
  experimental: {
    serverActions: {
      allowedOrigins: ['*'],
    },
  },
  // Disable strict mode for fetch
  httpAgentOptions: {
    keepAlive: true,
  },
};

export default nextConfig;
