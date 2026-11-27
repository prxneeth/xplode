// Publishes the raw video frames in ./xplodevidframes (ezgif-frame-001.jpg …)
// as the numbered sequence the hero canvas loads: public/sequence/1.jpg … N.jpg
//
//   node scripts/build-frames.mjs            copy the JPGs untouched (default)
//   node scripts/build-frames.mjs --webp=60  re-encode to WebP at quality 60
//
// The ezgif JPGs are already heavily compressed, so re-encoding them to WebP
// only saves bytes at a visibly lower quality. If you re-export the frames
// from the source video as PNG, use --webp and set SEQUENCE.ext in lib/site.ts.
import { copyFile, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const SRC = path.resolve("xplodevidframes");
const OUT = path.resolve("public/sequence");
const webpArg = process.argv.find((a) => a.startsWith("--webp"));
const quality = webpArg ? Number(webpArg.split("=")[1] ?? 60) : null;

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
if (!files.length) throw new Error(`No frames found in ${SRC}`);

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const sharp = quality ? (await import("sharp")).default : null;
let bytes = 0;

await Promise.all(
  files.map(async (file, i) => {
    const from = path.join(SRC, file);
    const to = path.join(OUT, `${i + 1}.${sharp ? "webp" : "jpg"}`);
    if (sharp) await sharp(from).webp({ quality, effort: 6 }).toFile(to);
    else await copyFile(from, to);
    const { size } = await stat(to);
    bytes += size;
  }),
);

console.log(
  `${files.length} frames -> public/sequence/*.${sharp ? "webp" : "jpg"} (${(bytes / 1e6).toFixed(1)} MB)`,
);
