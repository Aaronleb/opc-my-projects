#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out");
const SRC = path.join(ROOT, "src");
const PUB = path.join(ROOT, "public");

let failures = 0;
function fail(msg) {
  failures += 1;
  console.error("FAIL:", msg);
}
function pass(msg) {
  console.log("PASS:", msg);
}

function walk(dir, exts) {
  const result = [];
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...walk(p, exts));
    else if (exts.includes(path.extname(entry.name))) result.push(p);
  }
  return result;
}

const forbiddenInOut = [
  { label: "账号密码", pattern: "Admin123" },
  { label: "内网预发域名", pattern: "mkt-beta.joybuy.com" },
  { label: "真实测试人名", pattern: "李二豹" },
  { label: "开源底座名称", pattern: "芋道" },
  { label: "早期模板假邮箱", pattern: "li@chaoyang.dev" },
  { label: "客户公司名称", pattern: "明睿" },
  { label: "客户公司英文名", pattern: "Mingrui" },
  { label: "商城旧品牌名", pattern: "杯间酒里" },
  { label: "商城旧英文名", pattern: "ATELIER" },
  { label: "助手旧名称", pattern: "小睿" },
  { label: "广告平台旧名称", pattern: "Joywin" },
  { label: "旧视觉方案名", pattern: "蓝色海盐" },
  { label: "旧视觉方案英文名", pattern: "Sea Salt" },
  { label: "旧项目路由", pattern: "mr-harness" },
  { label: "旧教育项目路由", pattern: "mingrui-edu" },
  { label: "旧商城项目路由", pattern: "atelier-mall" },
];

const outFiles = walk(OUT, [".html", ".js", ".css", ".txt"]);
let outLeaks = 0;
for (const file of outFiles) {
  const content = fs.readFileSync(file, "utf8");
  for (const item of forbiddenInOut) {
    if (content.includes(item.pattern)) {
      fail(`${file} contains ${item.label}: ${item.pattern}`);
      outLeaks += 1;
    }
  }
}
if (outLeaks === 0) pass(`scanned ${outFiles.length} built files: no credentials, intranet host or unmasked names`);

const srcFiles = walk(SRC, [".ts", ".tsx"]);
let todoCount = 0;
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (/\b(TODO|TBD)\b/.test(content)) {
    todoCount += 1;
    fail(`${file} contains TODO/TBD marker`);
  }
  for (const item of forbiddenInOut) {
    if (content.includes(item.pattern)) fail(`${file} contains forbidden literal ${item.pattern}`);
  }
}
if (todoCount === 0) pass(`scanned ${srcFiles.length} source files: no TODO/TBD or forbidden literals`);

// Image weight budget (<400KB each) and referenced asset existence
const webpFiles = walk(path.join(PUB, "projects"), [".webp"]);
let heavy = 0;
for (const file of webpFiles) {
  const kb = fs.statSync(file).size / 1024;
  if (kb >= 400) {
    heavy += 1;
    fail(`${path.relative(ROOT, file)} is ${kb.toFixed(0)}KB (>=400KB budget)`);
  }
}
if (heavy === 0) pass(`all ${webpFiles.length} WebP assets under 400KB`);

let missingAssets = 0;
for (const file of walk(OUT, [".html"])) {
  const html = fs.readFileSync(file, "utf8");
  const matches = [...html.matchAll(/src="(\/(?:opc-my-projects\/)?(?:projects|_next)\/[^"]+)"/g)];
  for (const m of matches) {
    const raw = decodeURIComponent(m[1]);
    const assetPath = raw.startsWith("/opc-my-projects/") ? raw.slice("/opc-my-projects".length) : raw;
    if (!fs.existsSync(path.join(OUT, assetPath))) {
      missingAssets += 1;
      fail(`${file} references missing asset ${assetPath}`);
    }
  }
}
if (missingAssets === 0) pass("all referenced images and static assets exist in out/");

// First-load JS gzip budget
const homeHtml = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
const scriptSrcs = [...new Set([...homeHtml.matchAll(/<script[^>]+src="([^"]+\.js)"/g)].map((m) => m[1]))];
let totalGzip = 0;
for (const src of scriptSrcs) {
  const rel = src.startsWith("/opc-my-projects/") ? src.slice("/opc-my-projects".length) : src;
  const local = path.join(OUT, rel);
  if (fs.existsSync(local)) {
    totalGzip += zlib.gzipSync(fs.readFileSync(local)).length;
  }
}
const gzipKb = totalGzip / 1024;
console.log(`INFO: homepage initial <script src> total gzip = ${gzipKb.toFixed(1)} KB across ${scriptSrcs.length} scripts`);
// Next 16 App Router framework floor measured at ~169.5KB gzip; budget set to 185KB.
// Budget 195KB gzip: Next 16 framework floor ~170KB + bus/hero ~13KB + motion & 3D phone showcase ~3KB.
if (gzipKb > 195) {
  fail(`homepage initial JS gzip ${gzipKb.toFixed(1)}KB exceeds 195KB budget`);
} else {
  pass(`homepage initial JS gzip ${gzipKb.toFixed(1)}KB <= 195KB budget`);
}

if (failures > 0) {
  process.exit(1);
}
console.log("ALL CONTENT & BUDGET AUDITS PASSED");
