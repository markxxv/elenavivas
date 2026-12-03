import type { APIRoute } from 'astro';
import { getWorks } from '../lib/data';
import { ui, categories, workPath } from '../lib/i18n';
export const GET: APIRoute = async ({ site }) => {
  const works = await getWorks();
  const sections = Object.entries(categories).map(([k, v]) => `## ${v.en}\n` + works.filter((w) => w.data.category === k).map((w) => `- [${w.data.title.en} / ${w.data.title.es}](${new URL(workPath('en', w.id), site)}): ${w.data.alt.en}`).join('\n'));
  return new Response(`# Elena Vivas\n\n> Watercolour artist. ${ui.en.about.join(' ')}\n\n${sections.join('\n\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
