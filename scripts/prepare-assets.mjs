#!/usr/bin/env node
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const HOME = process.env.HOME;

const mallSrc = path.join(HOME, "Documents/project/atelier-mall/docs/v2/screenshots");
const work = path.join(ROOT, ".asset-work");
const pub = path.join(ROOT, "public");

async function toWebp(src, destRel, width, quality = 80, crop = null) {
  if (!fs.existsSync(src)) {
    console.warn("skip missing source:", src);
    return;
  }
  const dest = path.join(pub, destRel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  let pipeline = sharp(src);
  if (crop) pipeline = pipeline.extract(crop);
  await pipeline.resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(dest);
  const kb = Math.round(fs.statSync(dest).size / 1024);
  console.log(`${destRel} -> ${kb} KB`);
}

async function main() {
  await toWebp(path.join(mallSrc, "home_390px.png"), "projects/atelier-mall/images/phone-home.webp", 780, 84);
  await toWebp(path.join(mallSrc, "goods-terroir_390px.png"), "projects/atelier-mall/images/phone-detail.webp", 780, 84);
  await toWebp(path.join(mallSrc, "gift_390px.png"), "projects/atelier-mall/images/phone-gift.webp", 780, 84);
  await toWebp(path.join(work, "rendered/admin-showcase.png"), "projects/atelier-mall/images/admin-showcase.webp", 1600, 82);

  await toWebp(path.join(work, "rendered/miniprogram-board.png"), "projects/mingrui-edu/images/miniprogram-board.webp", 1680, 82);
  await toWebp(path.join(work, "rendered/web-admin-clean.png"), "projects/mingrui-edu/images/web-admin-clean.webp", 1600, 82);

  await toWebp(path.join(work, "mr-workbench-real.png"), "projects/mr-harness/images/workbench-real.webp", 1600, 82, { left: 0, top: 162, width: 2880, height: 1638 });
  await toWebp(path.join(work, "mr-widget-host.png"), "projects/mr-harness/images/widget-inject.webp", 1600, 82);

  await toWebp(path.join(work, "rendered/ad-board-showcase.png"), "projects/ad-platform/images/ad-board-showcase.webp", 1600, 82);
  await toWebp(path.join(work, "ad-posts-masked.png"), "projects/ad-platform/images/posts-live-masked.webp", 1600, 80);

  const videoSrc = path.join(work, "mr-schedule-demo.webm");
  if (fs.existsSync(videoSrc)) {
    const videoDest = path.join(pub, "projects/mr-harness/video/schedule-demo.webm");
    fs.mkdirSync(path.dirname(videoDest), { recursive: true });
    fs.copyFileSync(videoSrc, videoDest);
    console.log("video copied ->", Math.round(fs.statSync(videoDest).size / 1024), "KB");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
