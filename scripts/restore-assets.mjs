import { readFile, mkdir, access } from 'node:fs/promises';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
const assets = JSON.parse(await readFile(new URL('../src/data/image-sources.json', import.meta.url), 'utf8'));
for (const asset of assets) {
  const output = new URL(`../public${asset.local}`, import.meta.url);
  try { await access(output); console.log(`Keeping ${asset.id}`); continue; } catch {}
  const response = await fetch(asset.downloadUrl);
  if (!response.ok) throw new Error(`${asset.id}: HTTP ${response.status}. Ask the owner for an original replacement.`);
  await mkdir(new URL('.', output), { recursive: true });
  await sharp(Buffer.from(await response.arrayBuffer())).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 86 }).toFile(fileURLToPath(output));
  console.log(`Restored ${asset.id}`);
}
