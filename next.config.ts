import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only explicitly public routes ship during the marketing launch.
  pageExtensions: process.env.NODE_ENV === "development"
    ? ["public.tsx", "tsx", "ts"]
    : ["public.tsx"],
  poweredByHeader: false,
  experimental: {
    typedEnv: true,
  },
};

export default nextConfig;
