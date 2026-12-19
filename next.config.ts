import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // metadata 一律放在 <head>，讓所有搜尋引擎與分享預覽都讀得到
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  sassOptions: {
    includePaths: [path.join(process.cwd(), "src")],
  },
};

export default nextConfig;
