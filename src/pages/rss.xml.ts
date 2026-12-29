import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../config/site';
import { getPublishedWriting, getPublishedBianLessons } from '../lib/content';

export async function GET(context: APIContext) {
  // Only published entries: drafts are filtered by the helpers above.
  const writing = await getPublishedWriting();
  const lessons = await getPublishedBianLessons();

  const items = [
    ...writing.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.publishedAt,
      link: `/writing/${entry.id}/`,
      categories: [entry.data.pillar, ...entry.data.tags],
    })),
    ...lessons.map((entry) => ({
      title: `BIAN, simply — Part ${entry.data.part}: ${entry.data.title}`,
      description: entry.data.description,
      pubDate: entry.data.publishedAt,
      link: `/bian/${entry.id}/`,
      categories: ['bian'],
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${site.name} — banking architecture, BIAN, and AI engineering`,
    description: site.description,
    site: context.site ?? site.url,
    items,
    customData: '<language>en-gb</language>',
  });
}
