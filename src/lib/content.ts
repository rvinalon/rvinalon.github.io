import { getCollection, type CollectionEntry } from 'astro:content';

/** Published (non-draft) writing, newest first. Drafts never publish. */
export async function getPublishedWriting(): Promise<
  CollectionEntry<'writing'>[]
> {
  const entries = await getCollection('writing', ({ data }) => !data.draft);
  return entries.sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
}

/** Published (non-draft) BIAN lessons in reading order. */
export async function getPublishedBianLessons(): Promise<
  CollectionEntry<'bian'>[]
> {
  const entries = await getCollection('bian', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.part - b.data.part);
}

/** Published (non-draft) projects, featured first. */
export async function getPublishedProjects(): Promise<
  CollectionEntry<'projects'>[]
> {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return a.data.title.localeCompare(b.data.title);
  });
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export const pillarLabels: Record<
  CollectionEntry<'writing'>['data']['pillar'],
  string
> = {
  bian: 'BIAN, simply',
  'architecture-decisions': 'Architecture decisions',
  'ai-engineering': 'AI engineering',
  'build-in-public': 'Build in public',
};
