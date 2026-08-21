# 蔚印象 · 义乌设计师酒店官网

**AI 时代城市微度假设计酒店品牌官网** —— 作为「AI 帮助酒店完成数字化升级」的完整案例而构建。

技术栈：Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

## 快速开始

```bash
npm install
npm run dev        # 开发，默认 http://localhost:3000
npm run build      # 生产构建
npm run start      # 预览生产构建
```

- 首页默认中文：`/` 会 308 永久重定向到 `/zh`。
- 英文版：`/en`、`/en/rooms` 等，页头「中 / EN」可切换。

## 目录结构

```
app/
  layout.tsx                根布局（元数据 / 字体）
  page.tsx                  根路径 → 重定向 /zh
  [locale]/                 语言段（zh / en 两种语言，SSG 预渲染）
    layout.tsx              语言布局 + Header/Footer/AI助手 + Hotel JSON-LD
    page.tsx                首页（Escape City 叙事）
    hotel/page.tsx          酒店故事
    rooms/page.tsx          客房空间
    experience/page.tsx     入住体验
    explore/page.tsx        城市探索
    contact/page.tsx        联系我们 + FAQPage JSON-LD
  globals.css               设计系统（配色 / 字体 / 动画）
  sitemap.ts / robots.ts    SEO

components/
  pages/                    六个页面的内容组件
  Header.tsx / Footer.tsx   全局布局
  AIAssistant.tsx           右下角「探索蔚印象」AI 酒店顾问（概念演示）
  motion.tsx                动效原语（FadeIn / Parallax / Stagger）
  Picture.tsx               统一图片组件
  SectionHeading / PageHero / Buttons ...

data/                       内容数据（可替换的「资料库」）
  hotel.json  品牌/宣言/故事/理念/服务/联系方式
  rooms.json  房型 + 客房设施
  experience.json  入住体验
  explore.json  义乌目的地 + 48h 行程
  faq.json    常见问题（同时驱动 FAQPage 结构化数据）
  site.json   导航 / AI 助手文案 / 页脚

lib/
  i18n.ts      Locale 工具
  content.ts   类型安全的内容访问层
  seo.ts       每页本地化 Metadata / hreflang
  schema.ts    Schema.org JSON-LD（Hotel / FAQPage）

public/images/              占位图（安缦风 SVG，命名即语义）
```

## 内容替换

所有文案集中在 `/data/*.json`，双语字段为 `zh` / `en`。换酒店资料只需改 JSON。

占位图在 `/public/images/`，**用同名真实摄影文件（JPG/WebP）替换即可**。如需开启 next/image 优化，去掉 `components/Picture.tsx` 中的 `unoptimized`。

## 部署（GitHub Pages）

已上线：**https://luopengyirobin-code.github.io/weiyinxiang-hotel/**

- 静态导出配置见 `next.config.ts`（`output: export` + `basePath` + `trailingSlash`）。
- 部署常量在 `lib/site-config.ts`（`BASE_PATH` / `SITE_URL`）。
- 推送 `main` 分支即由 `.github/workflows/deploy.yml` 自动构建部署到 Pages。
- 完整可复用流程见 Claude skill：`deploy-github-pages`。

## SEO / GEO

- 每个页面有本地化 `title/description` 与 `hreflang`（zh-CN / en）。
- `[locale]/layout` 注入 **Hotel 实体** JSON-LD（含地址 / 经纬度 / 设施 / 房型）。
- 联系页注入 **FAQPage** JSON-LD（对应页内 FAQ 手风琴）。
- 提供 `robots.txt` 与 `sitemap.xml`。

换域名时改 `lib/site-config.ts` 的 `BASE_PATH` 与 `SITE_URL` 即可。

## AI 原生特性

右下角「探索蔚印象」是 AI 酒店顾问（概念演示），当前从 `/data` 检索模拟回答；
未来接入真实多模态大模型时，替换 `components/AIAssistant.tsx` 中的 `buildAnswer` 为 API 调用即可。
