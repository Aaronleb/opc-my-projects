# 李朝阳个人作品集网站（opc-my-projects）

面向「接活 / 远程技术合作获客」的个人作品集与案例展示站点。视觉走方向 A（可运行的交付现场 + 编辑级排版）：首屏是能亲手点的「系统总线」业务流演示，下面接四个非对称旗舰案例与定制详情页。

## 技术栈与构建方式

- Next.js（App Router，Turbopack）+ React 19 + TypeScript strict + Tailwind CSS v4
- 纯静态导出（`output: "export"`、`images.unoptimized: true`），无需 Node 后端或数据库
- Vitest 单元测试（纯状态机与指标计算逻辑）+ Python Playwright 端到端验收与素材制作脚本

## 本地开发与验收命令

```bash
pnpm install            # 安装依赖
pnpm dev                # 本地开发 http://localhost:3000
pnpm test               # Vitest 单元测试
pnpm typecheck          # tsc --noEmit
pnpm lint               # ESLint flat config
pnpm build              # 静态导出到 out/ 目录
node scripts/audit-content.mjs   # 敏感信息、图片体积与首屏 JS gzip 预算审计（需先 build）
python3 scripts/verify-site.py   # 对 out/ 跑完整 Playwright 端到端交互与响应式检查（需先 build）
```

站点默认中文路由保持不变：`/` 与 `/projects/<slug>/`。英文版使用可直接分享的前缀路由：`/en/` 与 `/en/projects/<slug>/`。页头提供「中文 / EN」切换。生产环境英文首页地址为 `https://aaronleb.github.io/opc-my-projects/en/`。

`pnpm dev` 仍挂在站点根路径 `http://localhost:3000`。生产构建 `pnpm build` 会把静态资源与路由前缀设为 `/opc-my-projects/`，用于 GitHub Pages 项目站。预览 `out/` 时需要把该目录挂到对应子路径，例如：

```bash
mkdir -p /tmp/pages-preview
ln -sfn "$PWD/out" /tmp/pages-preview/opc-my-projects
python3 -m http.server 8080 --directory /tmp/pages-preview
# 打开 http://localhost:8080/opc-my-projects/
```

也可以用任意静态服务器/Nginx，按 `/opc-my-projects/` 提供 `out/`。

## 上线前配置

目前**未配置联系方式**。GitHub Pages 发布地址为 `https://aaronleb.github.io/opc-my-projects/`。正式上线前：

1. **联系方式（不放任何假值）**：编辑 `src/data/site.ts` 顶部的 `contactConfig`：
   - `wechat`：真实微信号字符串。填好后页面会自动渲染「复制微信号」按钮（`src/components/layout/WechatCopyButton.tsx`）。
   - `email`：对外个人邮箱。填好后自动渲染 `mailto:` 直达链接。
   - `qrImage`：微信二维码图片路径（把图片放到 `public/contact/qr.webp` 后填 `"/contact/qr.webp"`）。
   - 三个字段保持默认空字符串时，页面只显示「联系方式配置位」说明和真实的 GitHub 主页链接，不放假号码、假邮箱或假二维码。
2. **站点域名（影响 OG 分享图、canonical、sitemap.xml）**：生产默认使用 GitHub Pages 地址 `https://aaronleb.github.io/opc-my-projects`。若以后换正式域名，构建时传入环境变量 `SITE_URL`：
   ```bash
   SITE_URL=https://你的正式域名 pnpm build
   ```
   本地 `pnpm dev` 未设置 `SITE_URL` 时仍使用 `http://localhost:3000`。
3. **GitHub Pages**：合并到 `main` 后，`.github/workflows/deploy-pages.yml` 会构建静态导出并发布到 `https://aaronleb.github.io/opc-my-projects/`。仓库需在 Settings → Pages 把 Source 设为 **GitHub Actions**，并允许 workflow 使用 `pages: write` 与 `id-token: write`。
4. **推送公开 GitHub 前的 git 作者**：本机当前 git `user.email` 是公司邮箱。如需推送到公开个人仓库（GitHub `Aaronleb`），建议先执行：
   ```bash
   git config user.name "你的个人署名"
   git config user.email "你的个人邮箱"
   ```

## 四个旗舰案例详情页

| 路由 | 内容要点 | 页面专属交互 |
| --- | --- | --- |
| `/projects/atelier-mall/` | 杯间酒里 ATELIER 私域商城（礼赠隐私隔离、积分兑券事务、首次来源与企微同步） | 人群包标签组合筛选模拟器（`segment-simulator`） |
| `/projects/mingrui-edu/` | ThinkPHP → Spring Boot 3 不停机共库重构、JWT+Redis 白名单、小程序与质量门禁 | SVG 架构图模块联动 + 灯箱画廊 |
| `/projects/mr-harness/` | 小睿教务 AI Agent Harness、人审写回、Guard 防越权、Nginx 零侵入悬浮挂件 | 本地真实工作台操作录屏 + SVG 架构图 + 灯箱 |
| `/projects/ad-platform/` | 四海外渠道投放平台、多维指标报表口径、参数化查询编译（含个人 refactor 复刻说明） | 多维报表（渠道筛选、搜索、20 列自定义列、实时汇总重算） |

## 素材与再生成脚本

`public/projects/` 内的 WebP 均为已脱敏成品，原始未脱敏截图只落在被 `.gitignore` 忽略的 `.asset-work/` 目录：

- `scripts/render-static-shots.py`：渲染干净演示数据画板（明睿小程序四联屏、明睿 Web 演示图、ATELIER 后台演示图、广告报表骨架图）与 5 张 OG 分享图。
- `scripts/capture-live-shots.py`：启动本地 mr-harness mock 服务（`~/Documents/project/mingrui/mr-harness`，端口 3080）登录本地演示账号截图、录制 webm 并截挂件注入页；广告平台真实脱敏截图需在运行时通过环境变量传入凭据和目标地址（**密码绝不写进脚本或落盘**）：
  ```bash
  MKT_USER='...' MKT_PASSWORD='...' MKT_BASE_URL='https://目标平台完整路径' python3 scripts/capture-live-shots.py
  ```
- `scripts/prepare-assets.mjs`（即 `pnpm run assets`）：用 sharp 将手机实机截图、渲染图和实时截图裁剪/压缩为 WebP，并复制录屏到 `public/`。

## 设计文档与实施计划

- 设计规格：`docs/superpowers/specs/2026-12-23-portfolio-showcase-design.md`
- 实施计划：`docs/superpowers/plans/2026-12-23-portfolio-showcase.md`

## 本次交付的实测验证记录（2026-12-23）

- 单元测试：Vitest 5 个测试文件 16 个用例全部通过（管线状态机幂等/人审闸门、联系方式空配置解析、多维指标汇总重算、标签组合筛选）。
- 静态检查：`pnpm typecheck`（tsc strict）、`pnpm lint`、`pnpm build` 全部零报错；静态导出 5 条页面路由 + `sitemap.xml` / `robots.txt`。
- 合规审计 `node scripts/audit-content.mjs`：`out/` 内不含密码、内网预发域名、未脱敏测试人名或开源底座名称；源码无 TODO/TBD；10 张 WebP 均 <100KB；首页首屏 `<script src>` 合计 182.6KB gzip。
- E2E `python3 scripts/verify-site.py`：全项通过（首屏人审点击、快速切换管线、375/768/1280/1440 四档宽度无横向溢出、`prefers-reduced-motion` 手动步进、4 个详情页 HTTP 200、灯箱左右键与 Esc/焦点归还、多维报表筛选联动、人群标签排除实时判定、零运行时 JS 异常）。
- Lighthouse 12（`--throttling-method=devtools` 真实限速）：
  - 移动端：Performance **95** / Accessibility **100** / Best Practices **100** / SEO **100**（LCP 2.4s，CLS 0）。
  - 桌面端：Performance **100** / Accessibility **100** / Best Practices **100** / SEO **100**。
  - 交叉验证：用 Chrome `PerformanceObserver` 在 4x CPU + 1.6Mbps + 150ms RTT 限速下测得真实 LCP 为 **1.67s**（默认 Lantern 模拟模式会把多 chunk 依赖链估算偏高，实测以真实浏览器观察值和 devtools 模式为准）。

## 动效与表现力升级（2026-12-24）

- **首屏编排**：主标题遮罩上滑揭示（纯 transform 位移，不影响首绘）、需求文字打字机与闪烁光标、总线舞台顶部扫光与鼠标跟随的环境网格辉光。
- **系统总线 2.0**：能量进度轨道与流动光彗、当前/待人审节点双层波纹扩散、节点卡片 3D 微倾与局部追光、点击确认后的高光扫过与 SVG 对勾描边动画、检视面板切换平滑过渡。
- **商城 3D 手机展台**：CoverFlow 式可点选手机界面切换（点击手机或下方胶囊标签触发位置/旋转/缩放弹性重排，下方业务解说同步切换）。
- **全站触感交互**：磁吸按钮（鼠标靠近轻微吸附、离开弹性回位）、鼠标追光卡片光晕、顶部钴蓝滚动进度条、原生滚动视差景深（`@supports` + `prefers-reduced-motion` 渐进增强）。
- **跨页与详情页过渡**：开启跨文档 View Transitions（`@view-transition { navigation: auto; }`，支持浏览器自动平滑切换页面）；灯箱打开缩放淡入与左右切图滑动、SVG 架构图选中层数据链路流光。
- **无障碍与降级**：所有动画默认保留最终可见终态，`prefers-reduced-motion: reduce` 时停用自动播放、脉冲、视差和位移并保留非运动色彩过渡（无全局 0.01ms 截断）。
- 交互实现集中在 `src/components/motion/MotionDirector.tsx`（事件委托 + rAF + CSS 变量，零 React 重渲染）与各组件自身状态机，未引入额外动画库。
