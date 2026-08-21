import type { NextConfig } from "next";
import { BASE_PATH } from "./lib/site-config";

const nextConfig: NextConfig = {
  /* GitHub Pages 静态部署（纯静态输出） */
  output: "export",
  /* 部署在仓库子路径，资源/链接需带此前缀 */
  basePath: BASE_PATH,
  /* Pages 需要 /zh/ 这样的带尾斜杠 URL 来命中 /zh/index.html */
  trailingSlash: true,
  /* 静态导出下图片不做运行时优化（当前均为本地 SVG 占位图） */
  images: { unoptimized: true },
  /* 指定工作区根目录，避免被上层目录的锁文件干扰 */
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
