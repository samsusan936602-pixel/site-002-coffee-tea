# SITE-002 "Brew & Leaf" — 工作交接文档

## 1. 项目概述

| 项目 | 说明 |
|------|------|
| 站点ID | SITE-002 |
| 站点名称 | Brew & Leaf |
| 类别 | specialty-coffee-tea (咖啡茶配件) |
| 域名 | brewleaf.com (待绑定) |
| 部署平台 | AWS Amplify (待部署) |
| 当前阶段 | READY_FOR_DEPLOY |

## 2. 当前状态

### 构建状态
- ✅ `npm run build` 通过 (13个路由全部编译成功)
- ✅ Dev server 运行正常 (HTTP 200)
- ✅ 79个产品已导入并分类
- ✅ 产品分类过滤功能正常
- ✅ 购物车居中弹窗模式
- ✅ 真实支付SVG图标 (Visa/MC/Amex/Discover/PayPal/ApplePay)
- ✅ CookieBanner + Toast通知系统

### 产品数据
| 分类 | 产品数 | 数据来源 |
|------|--------|----------|
| Signature Blends | 26 | Harney (6) + 外部 (20) |
| Herbal & Caffeine-Free | 27 | Harney (3) + 外部 (24) |
| Green Teas | 8 | 外部 (8) |
| Black Teas | 7 | 外部 (7) |
| Classic Teas | 5 | Harney (4) + 外部 (1) |
| Decaf | 5 | Harney (5) |
| Gift Cards | 1 | Harney (1) |
| **总计** | **79** | Harney (19) + 外部 (60) |

### 产品数据来源
- **Harney产品**: `lib/data/products.ts` — 19个产品，从 harney.com 抓取
- **外部产品**: `lib/data/external-products.ts` — 60个产品，从 Tea Nook / Flavors On Main / Flowerhead Tea 抓取
- **图片**: `public/images/products/` — 19个产品目录，含 .webp 格式图片

## 3. 技术架构

### 技术栈
- **框架**: Next.js 15.5.20 (App Router)
- **React**: 19.0.0
- **样式**: Tailwind CSS v4 + @theme inline
- **动画**: Framer Motion 11.x
- **图标**: lucide-react 0.460
- **状态管理**: Zustand 5.0
- **字体**: next/font/google (Playfair Display + Inter)
- **TypeScript**: 5.x

### 目录结构
```
site-002-coffee-tea/nextjs/
├── app/
│   ├── globals.css          # @theme inline + 20+命名CSS class
│   ├── layout.tsx           # next/font variable + ToastProvider + CookieBanner
│   ├── page.tsx             # 首页 (8区段)
│   ├── shop/page.tsx        # 商品列表 (分类过滤 + 排序 + Suspense)
│   ├── product/[id]/page.tsx # 商品详情页
│   ├── cart/page.tsx        # 购物车页面
│   ├── checkout/page.tsx    # 结账页面
│   ├── about/page.tsx       # 关于我们
│   ├── privacy/page.tsx     # 隐私政策
│   ├── refund/page.tsx      # 退款政策
│   ├── terms/page.tsx       # 服务条款
│   ├── returns/page.tsx     # 退货政策
│   └── api/
│       ├── products/route.ts
│       └── categories/route.ts
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # 公告栏 + 导航 + 搜索/购物车
│   │   ├── Footer.tsx       # Newsletter + 5列 + 真实SVG支付图标
│   │   └── CookieBanner.tsx # Cookie同意弹窗
│   ├── product/
│   │   └── ProductCard.tsx  # hover换图 + quick-add + badge + Toast
│   ├── cart/
│   │   └── CartDrawer.tsx   # 居中弹窗 + 弹簧动画
│   ├── animations/
│   │   ├── RevealOnScroll.tsx  # framer-motion whileInView
│   │   └── MagneticButton.tsx  # 磁吸hover效果
│   └── ui/
│       ├── button.tsx       # 5变体 + 4尺寸
│       ├── Toast.tsx        # ToastProvider + useToast
│       ├── card.tsx         # Card组件
│       ├── badge.tsx        # Badge组件
│       ├── input.tsx        # Input组件
│       └── sheet.tsx        # Sheet侧滑面板
├── config/
│   └── site.ts              # siteConfig + categories + navLinks
├── lib/
│   ├── utils.ts             # cn() + formatPrice + slugify
│   ├── format.ts            # formatUSD
│   ├── api/client.ts        # API客户端
│   ├── api/types.ts         # Product类型定义
│   ├── store/cart.ts        # Zustand购物车store
│   ├── store/ui.ts          # Zustand UI store
│   └── data/
│       ├── products.ts      # 19个Harney产品 + allProducts导出
│       └── external-products.ts # 60个外部产品
├── public/
│   ├── images/products/     # 产品图片 (junction link)
│   ├── sitemap.xml          # 自动生成
│   └── robots.txt           # 自动生成
├── package.json
├── tsconfig.json            # paths: { "@/*": ["./*"] }
├── next.config.ts           # images: { unoptimized: true }
└── postcss.config.mjs       # @tailwindcss/postcss
```

## 4. 设计系统

### 色彩系统
| Token | 值 | 用途 |
|-------|-----|------|
| --color-bg-primary | #FAF6F1 | 页面背景 (温暖纸色) |
| --color-bg-secondary | #FAF6F1 | 次要背景 |
| --color-bg-tertiary | #FFFFFF | 卡片背景 |
| --color-text-primary | #2C1810 | 正文文字 (深咖啡) |
| --color-brand-cta | #6F4E37 | 品牌色/按钮 (咖啡棕) |
| --color-accent | #C4A77D | 强调色 (金色) |
| --color-border | #E8D5B7 | 边框 |
| --glow | rgba(111,78,55,0.12) | 柔和发光 |
| --glow-strong | rgba(111,78,55,0.25) | 强发光 |

### 字体
- **Display**: Playfair Display (400-700) — 标题
- **Body**: Inter (300-700) — 正文
- **加载方式**: `next/font/google` variable模式

### 命名CSS Class
- `metal-text` — 金属渐变文字
- `brand-text` — 品牌色文字
- `glass` / `glass-dark` — 玻璃态背景
- `glow-cta` — CTA发光阴影
- `btn-brand` — 品牌按钮 (含hover sweep动画)
- `divider-brand` — 渐变分割线
- `card-brand` — 品牌卡片 (hover上浮+发光)
- `input-brand` — 品牌输入框
- `link-underline` — 动画下划线
- `skeleton-shimmer` — 骨架屏闪烁
- `noise-overlay` — SVG噪点纹理
- `prose-legal` — 法律页面排版

## 5. 首页区段 (8个)

1. **Hero** — 标题 "BREW WITH INTENTION" + Unsplash图片 + 滚动指示器
2. **Trust Bar** — 4个信任信号 (Free Shipping / Secure / Returns / Rating)
3. **Category Tiles** — 4个分类卡片带图片 (Pour-Over / Teapots / Espresso / Matcha)
4. **Featured Products** — 4个产品卡片 (从API加载)
5. **Brew Guides** — 3篇冲煮指南带阅读时间
6. **Origins** — 3个产地介绍 (Japan / Taiwan / Oregon)
7. **Brand Story** — 品牌故事 + Unsplash图片
8. **Reviews** — 3条评价带产品名称标签

## 6. 功能清单

### 已完成
- [x] 首页8区段布局
- [x] 产品分类过滤 (?cat=signature)
- [x] 产品排序 (Featured / Price / Rating)
- [x] 产品卡片 hover换图 + quick-add
- [x] 购物车居中弹窗 + 数量调整
- [x] Toast通知系统
- [x] Cookie同意弹窗
- [x] 真实SVG支付图标 (6种)
- [x] 响应式布局 (移动端适配)
- [x] 暗色公告栏
- [x] Newsletter订阅表单
- [x] Footer 5列布局 + 联系信息
- [x] 面包屑导航
- [x] Skeleton加载状态
- [x] 滚动动画 (RevealOnScroll)
- [x] prefers-reduced-motion 支持
- [x] SEO (sitemap.xml + robots.txt 自动生成)
- [x] OpenGraph metadata

### 待完善
- [ ] 产品详情页样式升级 (当前使用旧模板)
- [ ] 搜索功能
- [ ] 用户登录/注册
- [ ] 支付集成 (Stripe/PayPal)
- [ ] 产品评价系统
- [ ] 产品筛选 (价格范围/评分)
- [ ] 移动端导航优化
- [ ] 图片优化 (next/image + WebP)
- [ ] 实际产品图片替换Unsplash占位图

## 7. 部署准备

### 部署前需要用户提供
1. **公司资料**
   - 公司全称
   - 注册地址
   - 联系电话
   - 联系邮箱

2. **AWS配置**
   - Access Key ID
   - Secret Access Key
   - 区域 (如 us-east-1)

3. **域名**
   - 域名名称 (如 brewleaf.com)
   - DNS配置信息

4. **支付网关**
   - Stripe Public Key
   - Stripe Secret Key
   - PayPal Client ID (可选)

### 部署流程
```bash
# 1. 复制部署配置模板
cp services/deploy-prep/deploy-config.example.json deploy-config.json

# 2. 填写配置 (公司信息/AWS/域名/支付密钥)

# 3. 验证配置
node services/deploy-prep/validate.mjs --site D:\site-factory\sites\site-002-coffee-tea

# 4. 生成部署文件 (amplify.yml + .env.production)
node services/deploy-prep/deploy.mjs --site D:\site-factory\sites\site-002-coffee-tea

# 5. 推送到Git仓库

# 6. 在AWS Amplify Console连接Git仓库部署
```

## 8. 已知问题

| 问题 | 严重度 | 说明 |
|------|--------|------|
| 产品详情页使用旧模板 | 中 | `app/product/[id]/page.tsx` 未升级到新设计系统 |
| Hero图片使用Unsplash | 低 | 需替换为实际品牌产品图 |
| 分类图片使用Unsplash | 低 | Category Tiles使用通用图片 |
| 部分外部产品标题含转义符 | 低 | `external-products.ts` 中部分标题有 `\` |
| 无搜索功能 | 中 | Header搜索按钮无功能 |
| 无支付集成 | 高 | 结账页面仅为展示 |

## 9. 本地开发

```bash
# 进入项目目录
cd D:\site-factory\sites\site-002-coffee-tea\nextjs

# 安装依赖
npm install --legacy-peer-deps

# 启动开发服务器
npx next dev -p 3700

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 10. 关键文件索引

| 文件 | 用途 |
|------|------|
| `config/site.ts` | 站点配置 + 分类 + 导航链接 |
| `lib/data/products.ts` | Harney产品数据 (19个) |
| `lib/data/external-products.ts` | 外部产品数据 (60个) |
| `lib/store/cart.ts` | Zustand购物车状态 |
| `lib/store/ui.ts` | Zustand UI状态 (购物车开关) |
| `components/layout/Header.tsx` | 页首 (公告栏+导航+购物车) |
| `components/layout/Footer.tsx` | 页脚 (Newsletter+5列+支付图标) |
| `components/cart/CartDrawer.tsx` | 购物车弹窗 (居中模式) |
| `components/product/ProductCard.tsx` | 产品卡片 (hover+quick-add) |
| `components/ui/Toast.tsx` | Toast通知系统 |
| `app/globals.css` | 全局样式 (@theme inline + 20+命名class) |
| `app/page.tsx` | 首页 (8区段) |
| `app/shop/page.tsx` | 商店页 (分类过滤+排序) |

## 11. Factory系统Agent

本站点由Site Factory自动化系统构建，包含以下Agent:

| Agent | 位置 | 功能 |
|-------|------|------|
| factory-scheduler | `factory/scripts/factory-scheduler.mjs` | 7阶段流水线调度 |
| auto-design | `services/auto-design/engine.mjs` | 设计系统生成 (13类别配置) |
| source-discovery | `services/source-discovery/discover.mjs` | 数据源发现 |
| product-pipeline | `services/product-pipeline/cli.mjs` | 产品抓取 (5质量门禁) |
| reality-probe | `services/reality-probe/engine.mjs` | 5项真实性验证 |
| state-lint | `services/state-lint/lint.mjs` | 4项状态一致性检查 |
| design-reviewer | `services/design-reviewer/review.mjs` | 5项设计质量检查 |
| content-writer | `services/content-writer/generate.mjs` | 产品描述+JSON-LD生成 |
| seo-optimizer | `services/seo-optimizer/optimize.mjs` | SEO检查+sitemap生成 |
| deploy-prep | `services/deploy-prep/` | AWS Amplify部署准备 |

---

**文档生成时间**: 2026-07-21
**最后构建状态**: ✅ 通过 (13路由)
**Dev Server**: http://localhost:3700
