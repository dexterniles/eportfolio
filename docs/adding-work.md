# How to add work to the e-Portfolio

> **Quickest way:** drop files in the matching [`inbox/`](../inbox/README.md) folder (`models/`, `drawings/`,
> `code/`, `images/`, `documents/`) and ask your coding agent to process the inbox. The steps below are the
> manual route.

There are two kinds of entry:

- **Project** (`src/content/projects/<name>.md`): work worth an employer's click. It gets a page at `/projects/<name>`.
- **Catalog item** (`src/content/catalog/parts/`): a single part of an assembly. It has no page; it shows up inside its
  project.

Practice parts and small programs don't go on the site. Keep their source in `cad/` or `public/code/`, and if one is a
major project for a class, link it from [`src/data/courses.ts`](../src/data/courses.ts).

## 1. Copy the template

For a project, copy [`templates/project.md`](../templates/project.md) to `src/content/projects/<name>.md`. For a catalog
item, copy an existing one, such as `src/content/catalog/parts/a1003.md`. Restart the dev server after adding a file.

## 2. Fill in the front matter

The schema, with a comment on every field, is in [`src/content.config.ts`](../src/content.config.ts). Notes:

- Keep `summary` to one sentence and the write-up to about 200 words.
- Every image needs alt text describing it.
- `order` sets the position. The first six projects are on Home: the first one with a `model` spins in the hero, and the next five are in the grid.
- `draft: true` keeps a project on the dev server only.
- Catalog items need a `set:` from [`src/data/sets.ts`](../src/data/sets.ts). A project shows a set with `parts: <set>`.
- Title CAD111 parts with the official name from [`src/data/part-numbers.ts`](../src/data/part-numbers.ts), e.g.
  `A1003 · Pinion Shaft`.

## 3. Add a 3D model (`.glb`)

The viewer needs a `.glb` file in `public/models/`. Keep models under ~10 MB so they load quickly on phones.

### Single parts (STL → GLB)

#### SolidWorks
1. Open the part or assembly.
2. **File → Save As**, set *Save as type* to **STL (\*.stl)**, then click **Options…**
   - Output as: **Binary**
   - Resolution: **Fine** (use Custom and a coarser setting if the file is huge)
   - For assemblies, check **Save all components of an assembly in a single file**
3. Save, then convert it (from the `eportfolio` folder):
   ```sh
   npm run stl2glb -- ~/Desktop/Bracket.STL public/models/bracket.glb "#b8c0cc"
   ```
   The last value is the model's color (any hex color, optional). The model is meshopt-compressed for the
   web automatically (about 75% smaller with no visible difference).

#### Fusion 360
1. In the browser tree, right-click the body or component → **Save As Mesh** (or **File → Export** and choose STL).
2. Format **STL (Binary)**, Refinement **High**.
3. Convert it the same way:
   ```sh
   npm run stl2glb -- ~/Downloads/Bracket.stl public/models/bracket.glb "#e8590c"
   ```
   If the model shows up lying on its side, run it again with `--z-up` on the end.

**Tip:** for a single part, STL is all you need. For assemblies, use STEP instead (next section): an STL merges every
part into one mesh, so the site can't color or explode them.

### Assemblies (STEP → exploded, multi-color model)

1. In SolidWorks, open the assembly **collapsed**, then **File → Save As → STEP AP214 (\*.step)**.
2. Convert it (keeps the source file in `cad/`):
   ```sh
   npm run step2glb -- "cad/A1000 - Assembly.STEP" public/models/a1000.glb
   ```
   Each part number gets its own color; purchased hardware (names like `A1010_91744A537`) shares one gray, and
   its thread detail is simplified to keep the file small. `--color A1005=#d8a24a` overrides a color.

   **Shortcut for the parts:** add `--split public/models` and every designed part in the assembly is also written
   as its own single-part model (`public/models/a1003.glb`, …), so you don't have to export each part separately.
   Parts that already have a model are skipped (`--force` overwrites), and each part's size is printed for its
   spec table. Leave out parts you didn't model with `--skip A1001` (the arbor press frame was supplied by the
   instructor; credit supplied parts in the assembly's `labels:` instead of giving them a page). Then give each new
   part a file in `src/content/catalog/parts/` (title `A1003 · Pinion Shaft`) and run
   `npm run covers`.
3. Make the project in `src/content/projects/` with `model:` pointing at the file. The viewer adds an
   **Explode** button (and the **E** key), dashed explode lines, and a color key that links each part to its page.
4. Optional front matter:
   ```yaml
   view: { theta: 60, phi: 72 }   # starting camera angle, degrees
   explode:                       # [x, y, z] in assembly radii, Y up; parts left out slide out automatically
     A1002: [0, 0.75, 0]          #   by part number…
     "A1013#2": [0, 0, 0.45]      #   …or one placed copy, counted in file order
   labels:                        # names in the color key for parts not in part-numbers.ts
     A1001: Frame
   ```
5. Render the cover after the dev server has seen the new page (`npm run covers -- a1000`). Assembly covers are
   shown exploded. If the page errors on a missing cover image first, that's expected: render it, and it clears.

## 4. Add a drawing PDF

In a SolidWorks drawing: **File → Save As → Adobe Portable Document Format (\*.pdf)**.
Put it in `public/drawings/` and add it to the project's `sheets:` with a title, an `image` path, and alt text.
`npm run covers` renders the image, which phones show when they can't display the PDF.

## 5. Add images

Put screenshots or renders next to the Markdown file (e.g. in an `images/` folder beside it) and reference them
with a relative path. The site resizes and compresses them automatically.

For models and drawings, the card image can be rendered for you:

```sh
npm run covers                  # renders any missing covers (model: 3D viewer, drawing: page 1 of the PDF)
npm run covers -- spur-gear     # just this project; add --force to re-render an existing cover
```

It saves to `images/<name>.png` beside the Markdown file (or wherever `cover:` points) and tells you
the `cover:` line to add if it's missing. The first time on a new computer, and after Playwright updates, run
`npx playwright install chromium`.

## 6. Preview and publish

```sh
npm run dev      # preview at http://localhost:4321
npm run build    # optional: check that everything builds
git add -A && git commit -m "Add spur gear" && git push   # Vercel deploys automatically
```

## Personal info, résumé, and courses

- Name, tagline, email, LinkedIn, résumé: [`src/site.config.ts`](../src/site.config.ts) (the PDF is `public/resume.pdf`)
- Jobs, builds, skills, education: [`src/data/experience.ts`](../src/data/experience.ts). Keep it in step with the résumé.
- Courses: [`src/data/courses.ts`](../src/data/courses.ts)
