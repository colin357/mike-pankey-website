import { getCollection, type CollectionEntry } from 'astro:content';
export type Doc = CollectionEntry<'docs'>;

export const sections: Record<string, string> = {
  'reverse-mortgages': 'Reverse mortgages',
  'home-loans': 'Home loans',
  areas: 'Areas served',
  guides: 'Guides',
};
// The glob loader ids "x/index.md" as "x", which is also the URL we want.
export const href = (id: string) => `/${id}/`;
export const allDocs = async () => (await getCollection('docs')).sort((a, b) => a.data.order - b.data.order);
export const inSection = async (s: string) => (await allDocs()).filter((d) => d.id === s || d.id.startsWith(s + '/'));
/** First sentence or two of the short answer, for directory listings. */
export const blurb = (d: Doc) => d.data.description;
