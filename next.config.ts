import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // @ts-expect-error -- allowedDevOrigins is supported at runtime
    allowedDevOrigins: ["https://1a56934b8bac.ngrok-free.app/"],
  },
};

export default nextConfig;
