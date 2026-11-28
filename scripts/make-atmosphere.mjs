import sharp from "sharp";

const w = 720;
const h = 560;

const meta = await sharp("public/images/custom-cake-mobile.jpg").metadata();
const bandTop = 40;
const bandHeight = 420;

const extracted = await sharp("public/images/custom-cake-mobile.jpg")
  .extract({ left: 0, top: bandTop, width: meta.width, height: bandHeight })
  .resize(w, h, { fit: "cover", position: "centre" })
  .jpeg({ quality: 92 })
  .toBuffer();

const svg = Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f7c4b6" stop-opacity="0.42"/>
      <stop offset="20%" stop-color="#f3b9ab" stop-opacity="0.16"/>
      <stop offset="42%" stop-color="#f3b9ab" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
</svg>`);

await sharp(extracted)
  .composite([{ input: svg, blend: "over" }])
  .jpeg({ quality: 92 })
  .toFile("public/images/custom-cake-mobile-atmosphere.jpg");

const out = await sharp("public/images/custom-cake-mobile-atmosphere.jpg").metadata();
console.log("atmosphere", out.width, out.height);
