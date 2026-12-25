import sharp from "sharp";

// Hero: much darker, cinematic, subtle green tint, vignette feel
await sharp("public/assets/images/hero-architecture.webp")
  .resize({ width: 1600 })
  .grayscale()
  .modulate({ brightness: 0.55, saturation: 0 })
  // composite a dark gradient overlay for text contrast
  .composite([
    {
      input: Buffer.from(`<svg width="1600" height="1067"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090A0C" stop-opacity="0.55"/><stop offset="45%" stop-color="#090A0C" stop-opacity="0.35"/><stop offset="100%" stop-color="#090A0C" stop-opacity="0.92"/></linearGradient></defs><rect width="1600" height="1067" fill="url(#g)"/></svg>`),
      blend: "over"
    }
  ])
  .webp({ quality: 78 })
  .toFile("public/assets/images/hero-architecture-v2.webp");
console.log("done");
