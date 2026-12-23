// Groups of catalog parts (src/content/catalog/), each shown inside the project that lists it as `parts:`.
export const sets = [
  { slug: 'arbor-press', title: 'Arbor press parts' },
  { slug: 'c-clamp', title: 'C-clamp parts' },
] as const;

export const setSlugs = sets.map((s) => s.slug) as [string, ...string[]];
