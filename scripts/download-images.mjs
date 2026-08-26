import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PHOTOS } from '../src/data/photos.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'images')

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'BellaVistaDemo/1.0' } })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return Buffer.from(await res.arrayBuffer())
}

async function savePhoto(photo) {
  for (const width of [800, 1600]) {
    const base = `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=${width}&q=80`
    const jpg = await fetchBuffer(`${base}&fm=jpg`)
    await writeFile(join(outDir, `${photo.name}-${width}.jpg`), jpg)
    try {
      const webp = await fetchBuffer(`${base}&fm=webp`)
      await writeFile(join(outDir, `${photo.name}-${width}.webp`), webp)
    } catch {
      await writeFile(join(outDir, `${photo.name}-${width}.webp`), jpg)
    }
  }
  console.log('saved', photo.name)
}

await mkdir(outDir, { recursive: true })
for (const photo of Object.values(PHOTOS)) {
  await savePhoto(photo)
}

const { copyFile } = await import('node:fs/promises')
await copyFile(join(outDir, 'hero-1600.jpg'), join(outDir, 'og.jpg'))
console.log('done')
