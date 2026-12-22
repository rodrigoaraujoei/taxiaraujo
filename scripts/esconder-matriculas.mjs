// Hides number plates by covering fixed areas of each photo with a solid black rectangle (plain
// image processing with sharp, no AI: nothing is generated or redrawn).
//
//   node scripts/esconder-matriculas.mjs <source folder> <output folder> [--only-listed]
//
// Every file of the source folder is written to the output folder; files listed below get
// their plates covered. With --only-listed only the listed files are written (used for the
// hero photo in src/assets, rewritten in place). The originals are never changed unless the
// output folder is the source folder.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import sharp from 'sharp'

/** Plate areas in pixels of the original file: [left, top, width, height]. */
const PLATES = {
  'hero-frota.jpeg': [
    [664, 720, 94, 50],
    [990, 712, 96, 50],
  ],
  'palaciodofreixo.jpg': [[878, 646, 334, 94]],
  'marine.jpg': [
    [978, 812, 142, 66],
    [0, 556, 52, 30],
  ],
  '3.jpg': [
    [583, 333, 56, 40],
    [753, 298, 40, 30],
    [860, 262, 32, 26],
  ],
}

async function hidePlates(input, boxes) {
  const image = sharp(input)
  const { width, height } = await image.metadata()
  const overlays = []
  for (const [left0, top0, w0, h0] of boxes) {
    const left = Math.max(0, left0)
    const top = Math.max(0, top0)
    const w = Math.min(w0, width - left)
    const h = Math.min(h0, height - top)
    const block = await sharp({
      create: { width: w, height: h, channels: 3, background: { r: 0, g: 0, b: 0 } },
    })
      .png()
      .toBuffer()
    overlays.push({ input: block, left, top })
  }
  return image.composite(overlays)
}

const [src, out, flag] = process.argv.slice(2)
if (!src || !out) {
  console.error('Usage: node scripts/esconder-matriculas.mjs <source> <output> [--only-listed]')
  process.exit(1)
}
mkdirSync(out, { recursive: true })

for (const file of readdirSync(src)) {
  const boxes = PLATES[file]
  if (!boxes && flag === '--only-listed') continue
  const input = readFileSync(path.join(src, file))
  if (!boxes) {
    writeFileSync(path.join(out, file), input)
    continue
  }
  const ext = path.extname(file).toLowerCase()
  const result = await hidePlates(input, boxes)
  const buffer =
    ext === '.png' ? await result.png().toBuffer() : await result.jpeg({ quality: 92 }).toBuffer()
  writeFileSync(path.join(out, file), buffer)
  console.log(`Plates hidden: ${file} (${boxes.length})`)
}
