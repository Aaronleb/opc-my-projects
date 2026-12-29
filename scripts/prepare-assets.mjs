#!/usr/bin/env node
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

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
  await toWebp(path.join(work, "rendered/phone-home.png"), "projects/brand-mall/images/phone-home.webp", 780, 84);
  await toWebp(path.join(work, "rendered/phone-detail.png"), "projects/brand-mall/images/phone-detail.webp", 780, 84);
  await toWebp(path.join(work, "rendered/phone-gift.png"), "projects/brand-mall/images/phone-gift.webp", 780, 84);
  await toWebp(path.join(work, "rendered/admin-showcase.png"), "projects/brand-mall/images/admin-showcase.webp", 1600, 82);

  await toWebp(path.join(work, "rendered/miniprogram-board.png"), "projects/academic-admin/images/miniprogram-board.webp", 1680, 82);
  await toWebp(path.join(work, "live/workbench-clean.png"), "projects/academic-admin/images/web-admin-clean.webp", 1600, 82);

  await toWebp(path.join(work, "rendered/workbench.png"), "projects/academic-ai/images/workbench-real.webp", 1600, 82);
  await toWebp(path.join(work, "rendered/widget.png"), "projects/academic-ai/images/widget-inject.webp", 1600, 82);

  await toWebp(path.join(work, "rendered/ad-board-showcase.png"), "projects/ad-platform/images/ad-board-showcase.webp", 1600, 82);
  await toWebp(path.join(work, "rendered/facebook-dpa-masked.png"), "projects/ad-platform/images/facebook-dpa-masked.webp", 1600, 80);

}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
