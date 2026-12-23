# 李朝阳作品集网站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在当前仓库内完成李朝阳（接活/远程技术合作获客导向）的个人作品集网站，包含首屏可交互「系统总线」、四个定制旗舰案例详情页、服务与交付保障模块，全部静态可构建、本地测试与 Playwright 验收通过并本地 git 提交（不 push、不部署）。

**Architecture:** Next.js App Router 静态导出（`output: 'export'`），无后端与 CMS；内容与站点配置放强类型 `src/data/` 与 `src/content/projects/`，系统总线与多维报表为纯前端确定性状态机与纯计算函数（可单测）。素材通过一次性脚本从本机源仓库/本地 mock 服务生成脱敏 WebP 与 mp4/webm 放入 `public/`，原始未脱敏截图只落 git-ignored 临时目录。

**Tech Stack:** Next.js (App Router 稳定版) + React + TypeScript strict + Tailwind CSS v4 + Motion（仅轻量用于灯箱/过渡，可实测预算后裁剪）+ 本地 `@fontsource-variable` 字体 + Vitest（单元测试）+ Python Playwright（素材制作与端到端验收，本机已装 Chromium）+ sharp（图片 WebP 压缩与裁剪）。

**Spec:** `docs/superpowers/specs/2026-12-23-portfolio-showcase-design.md`

## Global Constraints

- 署名固定「李朝阳」，方向 A，主标题「把模糊的需求，做成跑起来的系统。」。
- 核心目的：接活 / 远程技术合作获客；四个旗舰项目顺序：杯间酒里商城 → 明睿教育 → mr-harness 小睿助手 → 广告投放平台。
- 第 12 节按用户本轮指令：联系方式只留配置位（`site.ts` 中 `wechat` / `email` / `qrImage` 默认空字符串），不放假的微信号、二维码或邮箱；广告个人职责用默认文案「企业级协作产品 · 参与投放管理与跨媒体报表模块研发」；不配置域名上线、不部署；首页底部加极简「其他独立实践」（圈地跑、演出雷达、HaTickets，只占约 1/4 屏高）。
- 色板：矿物白 `#F2F4F2`、纸面白 `#FFFFFF`、深岩青 `#152321`、次级文字 `#52605E`、电弧钴蓝 `#1F49E0`、钴蓝浅底 `#E6ECFC`、结构线 `#D5DBD8`、成功态 `#1E7A4C`。
- 文案禁忌：不用英文全大写眉标、非顺序编号、`A · B · C` 中间点堆砌、标题单词斜体变色、链接末尾 `→`、技能百分比进度条、虚构成交额或客户 logo 墙。内部链接箭头不用 Unicode `→` 字符。
- 安全红线：密码只从环境变量读取、绝不写入仓库文件；不输出内网域名（`mkt-beta.joybuy.com` 等）到页面、源码或文档注释；真实截图脱敏（员工账号、达人姓名、授权码、URL 参数、测试人名「李二豹」等）后转 WebP 才能进 `public/`；不用带「芋道管理系统」字样的后台图。
- 提交纪律：只本地 `git commit`，绝不 `git push`；Git 作者沿用仓库当前本地配置（推送前提醒用户自行改为个人邮箱）；lefthook 未安装导致 commit 打印 `Can't find lefthook in PATH` 但不阻断（已实测 exit 0）。
- 工作区裁决：用户明确要求在当前仓库本地提交完成，故直接在当前工作区 `main` 分支施工，不另建 worktree（在 ledger 记录 Ruling）。

## Review Focus

1. 联系方式未配置（空字符串）时：`getActiveContactChannels()` 返回空数组，页面不渲染假微信号/假二维码/`mailto:` 空链接，而显示诚实的「联系方式配置位」提示；一旦填入配置，复制按钮与 `mailto:` 链接正常出现。
2. Delivery Bus 排课管线未经人审点击时，无论时间推进多久都停在 `awaiting-confirmation`，绝不提前写回；点击确认后进入 `committed`，重复点击幂等不重复计数。
3. 管线切换（播放途中连点不同标签）时，旧计时器被清理，新管线节点进度从干净初始态重算，不出现跨管线串状态。
4. 广告多维报表：切换渠道后 CTR/CVR/新客成本由聚合后总量重算（非简单平均）；自定义列全部取消勾选时保留首列标识列或回退默认列，页面不崩溃；商城标签「同组任一 / 跨组全部 / 排除」组合筛选结果正确。
5. 移动端 375px 与开启 `prefers-reduced-motion` 时：系统总线退化为纵向可展开步骤流、无横向滚动条、静态高亮替代脉冲动画；灯箱支持 Esc/方向键与焦点恢复。

---

### Task 1: 工程脚手架与静态构建基线

**Files:**
- Create: `package.json`, `pnpm-lock.yaml`（安装生成）, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `next-env.d.ts`（生成）, `vitest.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`（临时占位，Task 4 替换）, `src/app/projects/[slug]/page.tsx`（临时最小页，Task 5 完善）, `tests/sanity.test.ts`
- Modify: `README.md`

**Interfaces:**
- Consumes: 无
- Produces: `pnpm dev`（3000 端口）、`pnpm build`（产出 `out/` 静态目录）、`pnpm test`（vitest run）、`pnpm lint`、`pnpm typecheck` 命令。

- [ ] **Step 1: 写最小测试与配置**

创建 `package.json`：
```json
{
  "name": "zhaoyang-portfolio",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "npx serve out -l 3001",
    "typecheck": "tsc --noEmit",
    "lint": "eslint .",
    "test": "vitest run",
    "assets": "node scripts/prepare-assets.mjs"
  }
}
```
依赖：`next`（stable）、`react`、`react-dom`、`motion`；devDependencies：`typescript`、`@types/node`、`@types/react`、`@types/react-dom`、`tailwindcss`、`@tailwindcss/postcss`、`postcss`、`eslint`、`eslint-config-next`、`vitest`、`sharp`、`@fontsource-variable/space-grotesk`、`@fontsource-variable/jetbrains-mono`。

`next.config.ts`：
```ts
import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
```
`tsconfig.json` 开启 `"strict": true`、`"noUncheckedIndexedAccess": true`（若 JSX 处理繁琐可关该项但保持 strict）。`.gitignore` 包含 `node_modules/`、`.next/`、`out/`、`.asset-work/`、`.superpowers/`、`*.tsbuildinfo`、`.DS_Store`。

`tests/sanity.test.ts`：
```ts
import { describe, expect, it } from "vitest";
describe("project setup", () => {
  it("runs unit tests", () => {
    expect(2 + 2).toBe(4);
  });
});
```

- [ ] **Step 2: 安装依赖并验证测试与构建**

Run: `pnpm install && pnpm test && pnpm typecheck && pnpm build`
Expected: Vitest 1/1 通过，`tsc` 0 错误，`next build` 成功且生成 `out/index.html` 与 `out/projects/<slug>/index.html`。

- [ ] **Step 3: Commit**

`git add` 上述工程文件（排除 `node_modules`、`.next`、`out`），提交 `chore: scaffold Next.js static portfolio project`。

---

### Task 2: 内容模型、站点配置与纯逻辑层（TDD）

**Files:**
- Create:
  - `src/data/site.ts` — `siteConfig`（name `李朝阳`、englishName `Zhaoyang Li`、tagline、summary、githubUrl `https://github.com/Aaronleb`、contact 配置位 `contact: { wechat: "", email: "", qrImage: "" }`、`getActiveContactChannels()`）
  - `src/data/projects.ts` — `ProjectMeta` 类型与 `projects` 数组（4 项，slug：`atelier-mall`、`mingrui-edu`、`mr-harness`、`ad-platform`）、`secondaryPractices`（圈地跑、演出雷达、HaTickets 3 项极简条目）、`getProjectBySlug(slug: string)`
  - `src/components/hero/pipelines.ts` — 纯函数/状态机：`PipelineId = 'schedule-agent' | 'ad-report' | 'mall-crm'`，`PipelineNode`、`PipelineDefinition`（含 `id`, `tabLabel`, `inputLabel`, `nodes`, `approvalPrompt?`, `finalActionLabel?`）、`PIPELINES`、`BusStatus = 'idle' | 'running' | 'awaiting-confirmation' | 'committed' | 'done'`、`BusState`（`pipelineId`, `activeStep`, `status`, `committedCount`）、`initialBusState(pipelineId: PipelineId): BusState`、`advanceBus(state: BusState): BusState`、`confirmBusCommit(state: BusState): BusState`、`selectBusPipeline(pipelineId: PipelineId): BusState`
  - `src/components/case-study/metrics.ts` — 广告多维报表演示数据与纯函数：`AdRow`、`AdMetricColumn`、`AD_COLUMNS`（约 22 列指标+维度）、`AD_DEMO_ROWS`（覆盖 meta/google/tiktok/apple 渠道，虚构 campaign 名与干净数值）、`summarizeRows(rows: AdRow[]): AdTotals`（汇总后重算 `ctr = clicks/impressions`、`cpc = cost/clicks`、`cvr = conversions/clicks`、`costPerNewUser = cost/newUsers`，除数为 0 时返回 `0`）、`filterRowsByChannel(rows: AdRow[], channel: string): AdRow[]`、`resolveVisibleColumns(columns: AdMetricColumn[], selectedKeys: string[]): AdMetricColumn[]`（若 `selectedKeys` 为空回退前 8 列默认集合；首列维度固定保留）
  - `src/components/case-study/segment.ts` — 商城标签组合筛选纯函数：`SegmentRule = { groupTag: string; tags: string[]; excludedTags?: string[] }`、`evaluateSegment(userTags: string[], rule: SegmentRule): boolean`（组内任一命中 + 排除标签一票否决，支持多组 `matchesMultiGroup(userTags, rules: { groupTag: string; tags: string[] }[], excluded: string[])` 跨组全部命中）
- Test: `tests/site.test.ts`, `tests/pipelines.test.ts`, `tests/metrics.test.ts`, `tests/segment.test.ts`

**Interfaces:**
- Produces（后续组件严格按此签名调用）：
  - `getActiveContactChannels(): { type: 'wechat' | 'email'; label: string; value: string; href?: string }[]`（含 `qrImage` 由 `hasQrCode(): boolean` 判断，二维码非空时渲染 `next/image`）
  - `PIPELINES: PipelineDefinition[]`（顺序：`schedule-agent`、`ad-report`、`mall-crm`）
  - `BusState` 字段：`{ pipelineId: PipelineId; stepIndex: number; status: BusStatus; committedCount: number }`；`advanceBus` 在 `running` 时 `stepIndex` 前进，到最后一个需审批节点时变为 `awaiting-confirmation`；非排课管线无审批节点则走完后为 `done`；`confirmBusCommit` 仅在 `status === 'awaiting-confirmation'` 时将 `status` 置为 `committed` 且 `committedCount` 增加一次（幂等）。
  - `summarizeRows(rows: AdRow[]): { impressions: number; clicks: number; cost: number; conversions: number; newUsers: number; ctr: number; cpc: number; cvr: number; costPerNewUser: number }`（`ctr`/`cvr` 返回小数，如 `0.0215` 表示 2.15%）

- [ ] **Step 1: 先写失败测试（RED）**

编写四个测试文件，覆盖 Review Focus 第 1–4 条，关键断言示例：
- `tests/site.test.ts`：默认 `contact` 为空时 `getActiveContactChannels()` 为 `[]`；把配置改为非空值（临时构造/纯函数参数化 `resolveContactChannels(contact)` 更便于纯测，提供 `resolveContactChannels(contact)` 与包装函数）时返回 `wechat` 项和 `mailto:` 邮箱项；邮箱为 `''` 时不产生 `mailto:`。
- `tests/pipelines.test.ts`：`schedule-agent` 反复调用 `advanceBus`（循环 20 次）后状态恒为 `'awaiting-confirmation'` 且 `committedCount === 0`；调用 `confirmBusCommit` 后变为 `'committed'`、`committedCount === 1`；再次调用 `confirmBusCommit` 仍为 `1`；`selectBusPipeline('ad-report')` 重置 `stepIndex === 0`、`committedCount === 0`；`ad-report` 与 `mall-crm` 循环 `advanceBus` 最终 `status === 'done'`。
- `tests/metrics.test.ts`：两行 impressions `[1000, 2000]`、clicks `[10, 20]` 聚合后 `ctr === 0.01`；空数组不抛错且 `cpc === 0`；`resolveVisibleColumns(cols, [])` 返回长度 > 0 且包含首列 key。
- `tests/segment.test.ts`：同组任一、跨组全部、排除标签否决三类断言各一。

Run: `pnpm test`
Expected: 因模块不存在全部 FAIL。

- [ ] **Step 2: 实现纯逻辑与数据（GREEN）**

实现上述 4 个源文件，确保案例事实与规格第 6 节一致（不得编造虚假指标；演示数值明确在 UI 标注「演示数据」）。Run `pnpm test && pnpm typecheck` → 全部 PASS。

- [ ] **Step 3: Commit**

提交 `feat: add site data model and pure state machines for bus, ad metrics, and tag segments`。

---

### Task 3: 素材生产与脱敏管线（图片、小程序预览、小睿截图与录屏、广告脱敏截图、OG 图）

**Files:**
- Create: `scripts/prepare-assets.mjs`（sharp 转 WebP、尺寸压缩、必要裁切/遮盖）, `scripts/render-static-shots.py`（Playwright 渲染重绘的干净「蓝色海盐」四联屏 HTML、ATELIER 品牌演示后台 HTML、四项目架构主视觉不需要截图——架构图在 Task 5 用 SVG 组件；以及 OG 1200×630 PNG 卡片 5 张）, `scripts/capture-live-shots.py`（本地启动 mr-harness mock 服务截图与录制视频 + 可选环境变量登录广告后台做 DOM 级虚构化替换后截图）
- Output（提交入 git 的脱敏产物）: `public/projects/<slug>/images/*.webp`、`public/projects/<slug>/video/*.webm`（若录制成功且体积 ≤ 4MB）、`public/og/default.png`、`public/og/<slug>.png`
- 临时目录：`.asset-work/`（已在 `.gitignore` 忽略，原始未脱敏图绝不提交）

**素材清单与处理规则：**

1. **商城 `atelier-mall`**（源 `/Users/ext.lierbao1/Documents/project/atelier-mall/docs/v2/screenshots/`）：
   - `home_390px.png` → `phone-home.webp`（780 宽，质量 82）
   - `goods-terroir_390px.png` → `phone-detail.webp`
   - `gift_390px.png` → `phone-gift.webp`（先用 ReadMediaFile 确认画面好看；若一般则换 `points_390px.png` → `phone-points.webp`）
   - 另外用 HTML 重绘一张 ATELIER 品牌运营看板演示大图（含清晰虚构演示数据：GMV、订单、会员来源漏斗、标签分布，左上角「ATELIER 品牌运营后台 · 演示数据」）`admin-showcase.webp`（1600×1000 或 Playwright 1440×900 2x 缩放后 sharp 压到 1600 宽）——干净、无芋道字样、无全 0 数据。
2. **明睿教育 `mingrui-edu`**：
   - 用 HTML+CSS 按「蓝色海盐」风格（浅冰蓝渐变头图、白色圆角卡、青蓝主色 `#2B7A8B`）重绘四联屏静态 HTML：教务工作台（演示人名「林知夏」「周予安」等）、课表管理、学员档案（姓名「林知夏」、教务「林老师」）、个人中心（「林老师 · 教务主管」），四台手机排在一张 1600×1080 浅冰蓝底图上，标题写「明睿教育 · 微信小程序」，不带「非真机截图」字样 → Playwright 截图 → `miniprogram-board.webp`。
   - 精选 Web 管理端真实手册截图 3 张（先 ReadMediaFile 检查 `docs/images/edu-manual/01-student-list.png`、`07-student-sign-page.png`、`18-class-detail.png`）：若含手机号/真实姓名，用 Playwright 加载源系统不可行时改用 sharp 遮盖或 HTML 重绘干净教务后台列表/排课看板图 `web-admin-clean.webp`。稳妥优先：默认生成一张 HTML 重绘的高清 Web 教务管理后台演示图（侧边栏菜单与真实模块名一致：学员管理、班课管理、一对一排课、合同与订金、课时对账；表格全为虚构干净姓名与手机号掩码 `138****0001`），保证 100% 无隐私泄漏。再从中挑 `edu-manual` 里干净的 1–2 张作辅图。
3. **mr-harness**：
   - 在 `~/Documents/project/mingrui/mr-harness` 下后台运行 `node apps/web-server/src/server.mjs`（默认端口 3080），用 Python Playwright 打开 `http://127.0.0.1:3080`，查登录页「本地演示账号」按钮并点击登录（只走本地 mock，不连真实 OA/不填真实密码）。
   - 在对话输入框发送一条排课或学员查询（如「给学员安排本周一对一英语课」或快捷词），等待 SSE 思考过程与卡片渲染，截取 1440×900 工作台高清图 `workbench-real.webp`（存入 `.asset-work` 检查无真实敏感数据后转 WebP）。
   - 用 Playwright `record_video_dir` 录制一段 12–20 秒操作视频（点击提问 → 思考过程时间线 → 生成排课卡）转为 WebM（若 Playwright 只录 webm 直接保留 webm 并确认大小 < 5MB，ffmpeg 若存在可压缩）。
   - 若本地服务因环境原因无法启动，则 fallback 用 HTML 按 CHANGELOG 描述精确自绘小睿工作台界面截图，并在文案注明「基于真实业务流程的界面演示」。
4. **广告投放平台 `ad-platform`**：
   - 首页主视觉与详情主图：用 HTML/CSS 或 React 组件做精致界面骨架展示（详情页直接上 React 可交互 `AdMetricsDemo` 组件；首页展架用 HTML 渲染一张超宽多维报表视觉图 `ad-board-showcase.webp`：深色顶栏「Ad Platform · Cross-Media」+ Meta/Google/TikTok/Apple 渠道栏 + 虚构 Campaign 行 + 20 列横向滚动视觉与 Summary 行，标注演示数据）。
   - 真实后台脱敏图（尝试项）：用 Python Playwright 打开 `https://mkt-beta.joybuy.com/m/ads-manager/facebook/post`，从环境变量 `MKT_USER` / `MKT_PASSWORD` 读取账号密码（**不写死脚本里**；未设置环境变量则跳过），登录后用 `page.evaluate` 遍历表格文本节点替换达人姓名为 `Creator A / B / C`、Post ID 为 `DEMO-100xx`、清空/替换授权码与 URL 查询参数后再截图到 `.asset-work`，转 WebP `posts-live-masked.webp`。若环境变量执行受阻（内网证书/跳转），记录原因并跳过，以界面骨架演示图为主，不阻塞。
5. **OG 分享图**：用同一个 HTML 模板生成 5 张 `1200×630` PNG（深岩青 `#152321` 底、钴蓝细线几何节点装饰、「李朝阳」署名、对应项目名或首页主标题）。

**步骤与验证：**
- [ ] Step 1: 检查 `gift_390px.png` 与 `edu-manual` 备选图质量（ReadMediaFile）。
- [ ] Step 2: 写 `scripts/prepare-assets.mjs` 与 `scripts/render-static-shots.py`，运行生成静态图与 OG 图。
- [ ] Step 3: 写 `scripts/capture-live-shots.py`，尝试起 mr-harness mock 服务截图/录屏；尝试环境变量驱动的广告脱敏截图（若跑不通记录原因并清理进程）。
- [ ] Step 4: 用 ReadMediaFile 抽查生成的 WebP（商城后台演示图、明睿四联屏、明睿 Web 后台、小睿工作台、广告演示大图），确认无「李二豹」、无「芋道」、无员工账号/达人隐私、无密码，文件大小合理（单张 WebP < 350KB，手机图 < 150KB）。
- [ ] Step 5: Commit `feat: add sanitized project visuals, OG cards, and reproducible asset scripts`。

---

### Task 4: 全局样式、布局骨架、首屏系统总线与首页完整版式

**Files:**
- Modify: `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/data/site.ts`（若需补导航文案）
- Create:
  - `src/components/ui/Button.tsx`（或链接式按钮样式类）
  - `src/components/layout/SiteHeader.tsx`（吸顶、滚动加毛玻璃细线、锚点链接「案例」「服务场景」「交付保障」「关于我」+「联系我」按钮、手机抽屉菜单，Esc 可关）
  - `src/components/layout/ContactSection.tsx`（深岩青收尾 + 关于李朝阳文案 + 配置驱动的联系方式；空配置时显示「联系渠道配置中」配置位说明，不出现假邮箱/微信号/二维码；邮箱存在时 `mailto:`；微信存在时一键复制 + 「已复制微信号」状态提示，复制失败回退显示文本供手动复制）
  - `src/components/hero/DeliveryBus.tsx`（客户端组件：`role="tablist"` 三标签方向键切换、定时器驱动 `advanceBus` 约 750ms 一步、切换标签清理旧 timer 并 `selectBusPipeline`、节点卡片可点击选中看报文、「确认排课（3 节）」按钮触发 `confirmBusCommit`、SVG 连接线脉冲动画、`prefers-reduced-motion` 下不跑定时器直接静态展示可点击步骤、`md:` 以下纵向步骤手风琴）
  - `src/components/hero/NodeInspector.tsx`（展示当前节点 `title`、`summary`、`payload` 等宽代码块 JSON/SQL，排课确认状态徽标）
  - `src/components/home/PhoneMockup.tsx`（精致手机外框 + `next/image`，可选极简状态栏与阴影）
  - `src/components/home/FlagshipGallery.tsx`（4 个非对称展架：商城三手机画廊+后台横条；明睿左大 Web 图+文案+右下小程序叠图或双图拼接；mr-harness 深岩青小睿工作台大图+质量指标徽标；广告全宽报表大图+4 渠道切换视觉条）
  - `src/components/home/ServiceScenarios.tsx`（4 个客户痛点场景分栏区块 + 对应案例内链）
  - `src/components/home/DeliveryProof.tsx`（4 条交付承诺 + 流程线 1→4 编号里程碑 + 真实交付物说明）
  - `src/components/home/SecondaryPractices.tsx`（占高约 1/4 屏的三行极简列表：圈地跑 / 演出雷达 / HaTickets，名称+一句话+标签，纯展示无假链接）

**设计细节要求（严格对照规格第 3、4、5 节）：**
- Tailwind v4 `@theme` 定义 `--color-base`, `--color-surface`, `--color-ink`, `--color-muted`, `--color-accent`, `--color-accent-soft`, `--color-line`, `--color-ok`。
- 字体：`@fontsource-variable/space-grotesk` 与 `jetbrains-mono` 在 `layout.tsx` 或 `globals.css` import；中文使用系统字体栈 `"PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Microsoft YaHei", sans-serif`。
- 锚点：`#cases`、`#services`、`#delivery`、`#about`、`#contact`。
- 内链不用 Unicode `→`，可用 SVG 小箭头图标或纯文字「查看案例」。
- 首页加载编排只做一次：总线节点依次点亮由状态机自然呈现，外层布局不做花哨入场位移。

**验证：**
- [ ] `pnpm test`（原单测保持全绿）、`pnpm typecheck`、`pnpm lint`、`pnpm build` 全部通过。
- [ ] 写 `scripts/verify-site.py`（Playwright）：启动 `npx serve out` 或 `next dev`（用静态 `out/` 最贴近交付），验证：首屏标题、默认排课管线等待确认按钮出现、点击确认后出现已写回、切换 3 个标签正常、手机 375px 下无横向滚动（`document.documentElement.scrollWidth <= innerWidth + 1`）且步骤为纵向、联系方式为空配置时不出现 `mailto:` 或假二维码。截图首页 1440 全页与 375 手机首页供 ReadMediaFile 审美走查。

- [ ] **Commit:** `feat: build interactive Delivery Bus hero and flagship home page`。

---

### Task 5: 四个定制项目详情页与专属交互组件

**Files:**
- Create:
  - `src/components/case-study/ScreenshotLightbox.tsx`（客户端组件：缩略图网格点击放大，`role="dialog"` `aria-modal="true"`，Esc 关闭、左右方向键切换、关闭后焦点归还触发按钮、点击图片外遮罩关闭、显示图注与 `当前/总数`）
  - `src/components/case-study/ArchDiagram.tsx`（SVG 架构图：深岩青线框与连线、钴蓝数据流箭头，支持悬停/聚焦模块节点高亮并在下方显示该模块职责说明，键盘 Tab 可聚焦各模块按钮组——可用 SVG `<g tabIndex={0}>` 或下方配套按钮列表双向联动，确保键盘无障碍）
  - `src/components/case-study/AdMetricsDemo.tsx`（客户端可交互多维报表：渠道筛选 Meta/Google/TikTok/Apple/全部、列自定义弹层勾选（至少保留首列，全取消时按 `resolveVisibleColumns` 回退默认列）、Summary 汇总行由 `summarizeRows` 实时计算百分比与成本、横向滚动表格、`table` 语义化表头与 aria-sort 可选不复杂化）
  - `src/components/case-study/CaseLayout.tsx`（统一详情页 7 段骨架：面包屑与返回、首屏价值标题+事实标签+主视觉、问题与约束、关键决策 3 条「问题/可选方案/选择理由/代价」、架构图、实机画廊、交付物与质量、相关案例互链与联系 CTA）
  - `src/content/projects/atelier-mall.tsx`、`mingrui-edu.tsx`、`mr-harness.tsx`、`ad-platform.tsx`（导出结构化 `CaseStudyContent` 对象，含定制 SVG 节点配置、3 条基于真实 README/CHANGELOG 的决策文案、画廊图片路径与说明、相关案例 slug）
- Modify: `src/app/projects/[slug]/page.tsx`（`generateStaticParams` 输出 4 个 slug，`generateMetadata` 生成各页独立 title/description/openGraph images `/og/<slug>.png`，`notFound()` 兜底未匹配 slug）

**各案例必写决策点（取材真实）：**
- 商城：礼赠流程的收礼人领取与成年确认设计；积分兑券「扣积分→发券→失败回滚」与限兑控制；动态画像「首次来源不覆盖」与企微标签同步失败重试日志。
- 明睿教育：为什么共用同一 MySQL 逐模块灰度替换而非一次性推倒重写；JWT + Redis 会话白名单兼顾无状态与强制下线；ArchUnit + Checkstyle + JaCoCo 保障 AI 辅助编码长期可维护性。
- mr-harness：自研六概念轻量 Runtime 而非 fork dsh 内核（可控、适配教务工具与 RBAC）；排课「AI 生成草稿 + Java 整批冲突 check + 人审二次复检 commit」的权责边界；Guard 白名单与数据域隔离、LLM 日限额与 token 成本计量、意图回归评测与赞踩闭环。
- 广告投放平台：多渠道指标口径（曝光/点击/转化/新客）与币种归一如何统一；为何用白名单 + 参数化查询编译替代拼接 SQL 防注入；Posts 达人授权帖子授权周期与授权码管理复杂度（配 `refactor` 个人复刻说明，标注个人复刻演示性质，默认职责表述）。

**验证：**
- [ ] `pnpm test && pnpm typecheck && pnpm lint && pnpm build` 全绿，确认 `out/projects/` 下 4 个目录各有 `index.html`。
- [ ] 扩展 `scripts/verify-site.py`：遍历 4 个详情页 HTTP 200、打开灯箱→键盘 ArrowRight 切图→Esc 关闭、检查联系方式与页脚内链、检查全站 HTML 内不存在 `mkt-beta`、`Admin123` 字符串。

- [ ] **Commit:** `feat: add four tailored project case study pages with interactive components`。

---

### Task 6: SEO/OG 接线、合规扫描、性能与响应式全量验收、本地提交与自审

**Files:**
- Modify: `src/app/layout.tsx`（Person JSON-LD、默认 metadataBase 用相对/占位安全处理——静态导出无域名时 `metadataBase` 可不设或使用相对路径 `/og/default.png` 并在文档注明上线域名后再设绝对地址）、`src/app/sitemap.ts`（若 `output: 'export'` 要求 `export const dynamic = 'force-static'` 则加上；若未配域名则跳过 sitemap 并在 README 说明）、`src/app/robots.ts`（同理）、`README.md`（本地开发、联系方式配置方法 `src/data/site.ts`、构建静态产物 `out/`、素材再生成脚本说明、上线前自查清单）
- Create: `scripts/audit-content.mjs`（自动扫描 `out/` 内所有 `.html`、`.js` 与 `src/` 源码，禁止出现密码、`mkt-beta.joybuy.com`、`李二豹`、`芋道`、`TODO`、`TBD`、假邮箱如 `li@chaoyang.dev`；验证 `public/projects` 每张图大小 < 400KB）

**执行与验收：**
- [ ] 跑 `node scripts/audit-content.mjs`、`pnpm test`、`pnpm typecheck`、`pnpm lint`、`pnpm build` 全绿。
- [ ] 跑 `python3 scripts/verify-site.py` 对静态产物做全链路 E2E（桌面 1440/1280、平板 768、手机 375 四档宽度无横向溢出；`prefers-reduced-motion: reduce` 下排课演示交互可用；键盘 Tab 焦点可见）。
- [ ] 尝试用 `npx --yes lighthouse http://localhost:PORT --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=.asset-work/lighthouse.json --chrome-flags="--headless"` 跑首页评分并记录真实数值（若下载/Chrome 环境受限则记录原因，并用首屏 JS 资源体积 gzip 测算 + 图片懒加载核查佐证性能预算 ≤ 180KB gzip 首页首屏 JS）。
- [ ] 视觉走查：用 ReadMediaFile 查看桌面首页、手机首页、4 个详情页截图，按 frontend-design 原则自查：非对称层级是否拉开、留白是否呼吸、是否有模板感/多余装饰/对比度问题；发现问题立即修复后重新构建与验证。
- [ ] 自审（无子代理，按用户未要求子代理的规则自行做最终代码与规格逐条核对审查），记录 `Final review: self-review`，列出 Rulings 与 deferred minors 写入 ledger。
- [ ] 提交最终 commit（如 `chore: finalize SEO, audits, docs, and quality verification`），确认 `git status` 干净、`git log` 有清晰本地提交历史、未执行任何 `git push` 或远程发布。
