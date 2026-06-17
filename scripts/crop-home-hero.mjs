import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const src = path.join(root, "assets/ui-reference/1-微信首页.png");
const out = path.join(root, "assets/ui-reference/1-微信首页-hero.png");

const meta = await sharp(src).metadata();
const { width, height } = meta;
console.log("source", width, height);

// 采样每行平均亮度，定位蓝色 hero 区与下方白卡片分界
const { data } = await sharp(src)
  .raw()
  .ensureAlpha()
  .toBuffer({ resolveWithObject: true });

const channels = 4;
let heroEnd = height;
for (let y = Math.floor(height * 0.08); y < height * 0.45; y++) {
  let r = 0;
  let g = 0;
  let b = 0;
  const samples = 40;
  for (let i = 0; i < samples; i++) {
    const x = Math.floor((width * (i + 0.5)) / samples);
    const idx = (y * width + x) * channels;
    r += data[idx];
    g += data[idx + 1];
    b += data[idx + 2];
  }
  r /= samples;
  g /= samples;
  b /= samples;
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  // 白卡片区域亮度明显升高
  if (lum > 235 && y > height * 0.12) {
    heroEnd = y;
    break;
  }
}

// 在 hero 区内找标题行起始（蓝底上白字区域）
let heroStart = Math.floor(height * 0.1);
for (let y = Math.floor(height * 0.06); y < heroEnd; y++) {
  let bright = 0;
  const samples = 30;
  for (let i = 0; i < samples; i++) {
    const x = Math.floor(width * 0.08 + (width * 0.35 * i) / samples);
    const idx = (y * width + x) * channels;
    const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
    if (lum > 200) bright++;
  }
  if (bright > samples * 0.15) {
    heroStart = Math.max(0, y - 6);
    break;
  }
}

// 底部裁切线固定；顶部在标题起点基础上再向上扩展（仅多含渐变区，不含设计稿顶栏标题）
const TOP_EXTEND_PX = 40;
const navTitleEnd = Math.max(0, heroStart - 88);
const cropTop = Math.max(navTitleEnd, heroStart - TOP_EXTEND_PX);
const cropHeight = heroEnd - cropTop;
console.log("detected crop", { cropTop, cropHeight, heroEnd, heroStart, topExtend: TOP_EXTEND_PX, navTitleEnd });

await sharp(src)
  .extract({ left: 0, top: cropTop, width, height: cropHeight })
  .png()
  .toFile(out);

console.log("written", out);
