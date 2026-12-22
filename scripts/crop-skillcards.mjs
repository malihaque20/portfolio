import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const projectDirectory = path.resolve(scriptDirectory, '..')
const sourceDirectory = path.join(projectDirectory, 'src', 'assets', 'skills', 'raw')
const outputDirectory = path.join(projectDirectory, 'src', 'assets', 'skills')
const cardSize = { width: 636, height: 890, radius: 60 }

const cards = [
  { name: 'code', left: 638, top: 145, width: 635, height: 892 },
  { name: 'design', left: 642, top: 148, width: 636, height: 895 },
  { name: 'health', left: 652, top: 170, width: 631, height: 887 },
  { name: 'ai', left: 642, top: 165, width: 636, height: 890 },
]

const roundedMask = Buffer.from(
  `<svg width="${cardSize.width}" height="${cardSize.height}" xmlns="http://www.w3.org/2000/svg"><rect width="${cardSize.width}" height="${cardSize.height}" rx="${cardSize.radius}" ry="${cardSize.radius}" fill="white"/></svg>`,
)

await mkdir(outputDirectory, { recursive: true })

for (const card of cards) {
  const input = path.join(sourceDirectory, `${card.name}.png`)
  const cropped = sharp(input)
    .extract({
      left: card.left + 2,
      top: card.top + 2,
      width: card.width - 4,
      height: card.height - 4,
    })
    .resize(cardSize.width, cardSize.height)
    .ensureAlpha()
    .composite([{ input: roundedMask, blend: 'dest-in' }])

  await cropped.clone().png().toFile(path.join(outputDirectory, `${card.name}.png`))
  await cropped.clone().webp({ quality: 85 }).toFile(path.join(outputDirectory, `${card.name}.webp`))
}

