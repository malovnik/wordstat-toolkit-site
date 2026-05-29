import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Сайт живёт по subpath: tools.nikexpert.ru/wordstat
  basePath: "/wordstat",
};

export default nextConfig;
