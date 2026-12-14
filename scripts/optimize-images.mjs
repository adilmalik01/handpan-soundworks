import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const roots = [
  "public/images/banners",
  "public/images/life",
  "public/images/map",
  "public/images/diff",
  "public/images/partners",
  "public/images",
];

const MAX_W = 1920;
const SKIP = new Set(["logo.jpg"]);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "assets" || entry.name === "mg") continue;
      files.push(...(await walk(full)));
    } else if (/\.(png|jpe?g|webp)$/i.test(entry.name) && !SKIP.has(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function optimize(file) {
  const buf = await fs.readFile(file);
  const image = sharp(buf, { failOn: "none" }).rotate();
  const meta = await image.metadata();
  if (!meta.width || !meta.format) return null;

  let pipeline = sharp(buf, { failOn: "none" }).rotate();
  if (meta.width > MAX_W) {
    pipeline = pipeline.resize({ width: MAX_W, withoutEnlargement: true });
  }

  const ext = path.extname(file).toLowerCase();
  let out;
  if (ext === ".png") {
    out = await pipeline.png({ compressionLevel: 9, quality: 80, effort: 9 }).toBuffer();
  } else if (ext === ".webp") {
    out = await pipeline.webp({ quality: 78 }).toBuffer();
  } else {
    out = await pipeline.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  }

  if (out.length >= buf.length * 0.98) return null;
  await fs.writeFile(file, out);
  return { file, before: buf.length, after: out.length };
}

const seen = new Set();
const files = [];
for (const root of roots) {
  try {
    for (const file of await walk(root)) {
      if (seen.has(file)) continue;
      seen.add(file);
      files.push(file);
    }
  } catch {
    // missing folder
  }
}

let saved = 0;
for (const file of files) {
  const result = await optimize(file);
  if (!result) continue;
  const delta = result.before - result.after;
  saved += delta;
  console.log(
    `${path.relative(process.cwd(), file)}  ${(result.before / 1024).toFixed(0)}KB → ${(result.after / 1024).toFixed(0)}KB`,
  );
}
console.log(`saved ${(saved / 1024 / 1024).toFixed(2)} MB across ${files.length} files`);
