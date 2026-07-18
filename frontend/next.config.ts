import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/teamflow-next-laravel",
  assetPrefix: "/teamflow-next-laravel/",
  images: { unoptimized: true },
};

export default nextConfig;
