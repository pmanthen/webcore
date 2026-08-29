import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a minimal Node server under `.next/standalone` for container images.
  output: "standalone",
  transpilePackages: ["@autonomous-ux/database"],
  serverExternalPackages: ["@prisma/client", "bullmq", "ioredis", "minio"],
};

export default nextConfig;
