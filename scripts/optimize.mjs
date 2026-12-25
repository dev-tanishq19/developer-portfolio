import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = "public/assets/projects";
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".png"))) {
  const src = path.join(dir, f);
  const out = src.replace(".png", ".webp");
  const info = await sharp(src)
    .resize({ width: 1280, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  console.log(`${f} -> ${path.basename(out)} ${(info.size/1024).toFixed(0)}KB (was ${(fs.statSync(src).size/1024).toFixed(0)}KB)`);
}
console.log("done");
