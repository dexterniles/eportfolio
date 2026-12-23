# Dexter Niles · e-Portfolio

My engineering portfolio: CAD projects, C software, and experience, written for employers. Built with [Astro](https://astro.build) and Tailwind CSS, with a custom [three.js](https://threejs.org) viewer that shows CAD models with SolidWorks-style edge lines. Hosted on Vercel at [dexterniles.vercel.app](https://dexterniles.vercel.app); every push to `master` deploys.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview at http://localhost:4321 |
| `npm run build` | Production build into `dist/` |
| `npm run stl2glb -- in.stl public/models/out.glb [#color] [--z-up]` | Convert a CAD STL export to a compressed web 3D model |
| `npm run step2glb -- in.step public/models/out.glb` | Convert a STEP assembly to a multi-color model the viewer can explode |
| `npm run covers [-- name] [--force]` | Render card images for models (3D viewer) and drawings (page 1 of the PDF) |
| `npm run compress-models` | Compress any `.glb` in `public/models/` that isn't compressed yet |
| `npm run og` | Rebuild the link-preview image (`public/og.png`) |
| `npm run icons` | Rebuild the favicon and home-screen icons from the logo |

## Where things live

| What | Where |
| --- | --- |
| Projects (one Markdown file and page each) | `src/content/projects/` |
| Individual parts of the assemblies (no page) | `src/content/catalog/` |
| Groups of catalog items | `src/data/sets.ts` |
| Jobs, builds, skills, education | `src/data/experience.ts` |
| Coursework section on Home (CAD111 and CIS158) | `src/data/courses.ts` |
| Redirects from old addresses | `vercel.json` |
| Official CAD111 part numbers and names | `src/data/part-numbers.ts` |
| Name, intro, contact info | `src/site.config.ts` |
| 3D models / drawing PDFs | `public/models/` / `public/drawings/` |
| Source CAD exports (STL, STEP) | `cad/` |
| Logo source files | `src/assets/logo/` |

## Docs

- [docs/adding-work.md](docs/adding-work.md): adding models, drawings, and other work
- [inbox/README.md](inbox/README.md): the drop-off folders for new files
- [docs/improvements.md](docs/improvements.md): what's still to do
