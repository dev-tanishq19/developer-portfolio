import sharp from "sharp";

// Hero: B&W brutalist architecture, dark cinematic
await sharp("public/assets/images/hero-architecture.webp")
  .resize({ width: 1600, withoutEnlargement: false })
  .grayscale()
  .modulate({ brightness: 0.85, saturation: 0 })
  .webp({ quality: 78 })
  .toFile("public/assets/images/hero-architecture-final.webp");
console.log("hero optimized");

// About: B&W architectural detail, slightly brighter
await sharp("public/assets/images/about-detail.webp")
  .resize({ width: 1000 })
  .grayscale()
  .modulate({ brightness: 0.9 })
  .webp({ quality: 80 })
  .toFile("public/assets/images/about-detail-final.webp");
console.log("about optimized");
