import sharp from "sharp";

/**
 * Single natural drip + seamless upper atmosphere.
 * - Pad: powder-rose only (no drip duplication, no stretch of the drip)
 * - Original: keeps the one drip; its top is soft-mixed into atmosphere
 * Pad=220 → cake framing unchanged (top: calc(82px - 32.929vw))
 */
const pad = 220;
const srcPath = "public/images/custom-cake-mobile.orig.jpg";
const outPath = "public/images/custom-cake-mobile-full-v6.jpg";
const CLEAN_X0 = 200;
const FEATHER_ATM = 36;
const FEATHER_DRIP = 52;

const meta = await sharp(srcPath).metadata();
const w = meta.width;
const h = meta.height;

const { data: src } = await sharp(srcPath)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

function at(x, y) {
  const xx = Math.max(0, Math.min(w - 1, x | 0));
  const yy = Math.max(0, Math.min(h - 1, y | 0));
  const i = (yy * w + xx) * 3;
  return [src[i], src[i + 1], src[i + 2]];
}

function isDrip(x, y) {
  if (x >= CLEAN_X0 || y >= 200) return false;
  const [r, g, b] = at(x, y);
  return (r + g + b) / 3 < 132 && r < 158;
}

// Clean atmosphere plate from drip-free columns
const refH = 96;
const clean = Buffer.alloc(w * refH * 3);
for (let y = 0; y < refH; y++) {
  for (let x = 0; x < w; x++) {
    const srcX = x < CLEAN_X0 ? CLEAN_X0 + ((CLEAN_X0 - x) % 70) : x;
    const a = at(Math.min(w - 1, srcX), y);
    const b = at(Math.min(w - 1, srcX + 18), Math.min(refH - 1, y + 1));
    const i = (y * w + x) * 3;
    clean[i] = Math.round(a[0] * 0.72 + b[0] * 0.28);
    clean[i + 1] = Math.round(a[1] * 0.72 + b[1] * 0.28);
    clean[i + 2] = Math.round(a[2] * 0.72 + b[2] * 0.28);
  }
}

function cleanAt(x, y) {
  const xx = Math.max(0, Math.min(w - 1, Math.round(x)));
  const yy = Math.max(0, Math.min(refH - 1, Math.round(y)));
  const i = (yy * w + xx) * 3;
  return [clean[i], clean[i + 1], clean[i + 2]];
}

function smoothstep(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

const outH = h + pad;
const canvas = Buffer.alloc(w * outH * 3);

// 1) Atmosphere pad
for (let y = 0; y < pad; y++) {
  const t = y / (pad - 1);
  const srcY = t * 0.78 * (refH - 1);
  for (let x = 0; x < w; x++) {
    const jx = ((y * 17 + x * 13) % 5) - 2;
    const [r, g, b] = cleanAt(x + jx, srcY);
    const i = (y * w + x) * 3;
    canvas[i] = r;
    canvas[i + 1] = g;
    canvas[i + 2] = b;
  }
}

// 2) Original photo, soft-joined into atmosphere (one drip only)
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const [pr, pg, pb] = at(x, y);
    const drip = isDrip(x, y);
    const feather = drip ? FEATHER_DRIP : FEATHER_ATM;
    const photo = y >= feather ? 1 : smoothstep(y / feather);
    const [ar, ag, ab] = cleanAt(x, refH - 1);

    const i = ((pad + y) * w + x) * 3;
    canvas[i] = Math.round(ar * (1 - photo) + pr * photo);
    canvas[i + 1] = Math.round(ag * (1 - photo) + pg * photo);
    canvas[i + 2] = Math.round(ab * (1 - photo) + pb * photo);
  }
}

await sharp(canvas, { raw: { width: w, height: outH, channels: 3 } })
  .jpeg({ quality: 95 })
  .toFile(outPath);

const { data: out } = await sharp(outPath).raw().toBuffer({ resolveWithObject: true });
let padDark = 0;
for (let y = 0; y < pad; y++) {
  for (let x = 0; x < 160; x++) {
    const i = (y * w + x) * 3;
    if ((out[i] + out[i + 1] + out[i + 2]) / 3 < 120 && out[i] < 145) padDark++;
  }
}
let atmJoin = 0;
let n = 0;
for (let x = CLEAN_X0; x < 620; x += 2) {
  const a = ((pad - 1) * w + x) * 3;
  const b = (pad * w + x) * 3;
  atmJoin +=
    Math.abs(out[a] - out[b]) +
    Math.abs(out[a + 1] - out[b + 1]) +
    Math.abs(out[a + 2] - out[b + 2]);
  n++;
}
const left = (() => {
  let r = 0,
    g = 0,
    b = 0,
    c = 0;
  for (let y = 40; y < 120; y++) {
    for (let x = 0; x < 100; x++) {
      const i = (y * w + x) * 3;
      r += out[i];
      g += out[i + 1];
      b += out[i + 2];
      c++;
    }
  }
  return [Math.round(r / c), Math.round(g / c), Math.round(b / c)];
})();

console.log({
  size: `${w}x${outH}`,
  padDark,
  atmJoin: Math.round(atmJoin / n),
  leftAvg: left,
});
