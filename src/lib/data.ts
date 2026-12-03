import { getCollection } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export async function getWorks() {
  const all = await getCollection('works');
  // Featured first, then a stable order that mixes categories.
  const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
  return all.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || hash(a.id) - hash(b.id));
}

export async function large(src: ImageMetadata) {
  const width = Math.min(src.width, Math.round((2000 * src.width) / Math.max(src.width, src.height)));
  const img = await getImage({ src, width, format: 'webp', quality: 82 });
  const thumb = await getImage({ src, width: 240, format: 'webp', quality: 70 });
  return { src: img.src, thumb: thumb.src, width, height: Math.round((width * src.height) / src.width) };
}

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/spaces/*.webp', { eager: true });
const links: Record<string, string[]> = {
  '01': ['desierto-bajo-el-sol', 'noche-en-el-desierto', 'casa-entre-cactus'],
  '02': ['bromelias-en-el-arbol'], '03': ['amapolas-en-bruma'], '04': ['uvas-violetas'],
  '05': ['nopal-al-amanecer'], '06': ['flor-solitaria'], '07': ['nopal-en-flor'], '08': ['amapolas-rojas'],
  '09': ['ramo-con-cerezas'], '10': ['pradera-y-cerca'], '11': ['retamas-junto-al-lago'], '12': ['luna-sobre-las-colinas'],
};
export const spaces = Object.entries(files).sort(([a], [b]) => a.localeCompare(b)).map(([path, m]) => {
  const n = path.match(/(\d+)\.webp$/)![1];
  return { n, image: m.default, works: links[n] ?? [] };
});

// Drop the autograph at src/assets/brand/signature.png and it is used across the site.
const sig = import.meta.glob<{ default: ImageMetadata }>('../assets/brand/signature.{png,webp,svg}', { eager: true });
export const signature = Object.values(sig)[0]?.default;
