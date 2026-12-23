// Groups of catalog items (src/content/catalog/). Sets with `coursework: true` are listed on the
// Coursework page; the others are shown inside the project that uses them.
export const sets = [
  { slug: 'arbor-press', title: 'Arbor press parts', coursework: false },
  { slug: 'c-clamp', title: 'C-clamp parts', coursework: false },
  { slug: 'vise', title: "Machinist's vise parts", coursework: true },
  { slug: 'corkscrew', title: 'Corkscrew parts', coursework: true },
  { slug: 'practice', title: 'Exercises', coursework: true },
  { slug: 'tutorials', title: 'SolidWorks tutorials', coursework: true },
  { slug: 'c-programs', title: 'C programs', coursework: true },
] as const;

export const setSlugs = sets.map((s) => s.slug) as [string, ...string[]];
