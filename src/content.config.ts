import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { setSlugs } from './data/sets';

// Projects: the work employers should open. One Markdown file each in src/content/projects/;
// the file name is the URL (arbor-press.md → /projects/arbor-press).
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.string(), // short label on the card, e.g. "Assembly"
      summary: z.string(), // one sentence, shown on the card and at the top of the page
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      model: z.string().optional(), // path under /public, e.g. /models/bracket.glb
      // Assemblies: explode offsets per part number ("A1012") or placed copy ("A1013#2"), as
      // [x, y, z] in assembly radii (Y up). Parts left out slide out automatically.
      explode: z.record(z.string(), z.array(z.number()).length(3)).optional(),
      // Assemblies: names for parts in the color key that aren't in src/data/part-numbers.ts.
      labels: z.record(z.string(), z.string()).optional(),
      view: z.object({ theta: z.number().optional(), phi: z.number().optional() }).optional(), // starting camera angle, degrees
      parts: z.enum(setSlugs).optional(), // show this set of catalog parts on the page
      // Drawings: a PDF under /public, plus a picture of it for phones that can't show PDFs in the page.
      sheets: z.array(z.object({ title: z.string(), pdf: z.string(), image: image(), alt: z.string() })).default([]),
      // Source files shown in the code viewer: a folder under /public plus the files to show, in tab order.
      code: z.object({ dir: z.string(), files: z.array(z.string()).min(1) }).optional(),
      draft: z.boolean().default(false), // dev server only, never published
      order: z.number().default(0),
    }),
});

// Catalog: individual parts and small programs. They have no page of their own. They appear inside
// a project (its `parts:` set) or on the Coursework page, where they link to `source` on GitHub.
const catalog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/catalog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      set: z.enum(setSlugs),
      summary: z.string(),
      size: z.string().optional(),
      model: z.string().optional(), // used by `npm run covers`
      cover: image().optional(),
      coverAlt: z.string().optional(),
      source: z.string().optional(), // file or folder in this repo, linked on GitHub
      order: z.number().default(0),
    }),
});

export const collections = { projects, catalog };
