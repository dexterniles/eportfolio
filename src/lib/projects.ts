import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';

export type Project = CollectionEntry<'projects'>;
export type CatalogItem = CollectionEntry<'catalog'>;

export const projectHref = (p: Project) => `/projects/${p.id}`;

// Published projects in order. Drafts only appear on the dev server.
export async function getProjects() {
  const list = await getCollection('projects', (p) => import.meta.env.DEV || !p.data.draft);
  return list.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export async function getSet(slug: string) {
  const list = await getCollection('catalog', (c) => c.data.set === slug);
  return list.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

// A file or folder in the repo, on GitHub (which shows STL files in its own 3D viewer).
export const githubHref = (path: string) => `${site.github}/tree/master/${path}`;
