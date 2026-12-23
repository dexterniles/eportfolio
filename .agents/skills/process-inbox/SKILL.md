---
name: process-inbox
description: >-
  Process new CAD models, assemblies, drawings, C code projects, images, or
  documents dropped into inbox/. Use when the user asks to process the inbox or
  add new coursework files staged in inbox/.
---

# Process Inbox

Turn staged files in `inbox/` into finished project entries, converted assets,
and rendered card covers. For manual commands and front-matter details, consult
[docs/adding-work.md](../../../docs/adding-work.md).

## Steps

1. **Inspect `inbox/`**:
   List non-`.gitkeep` files across `inbox/models/`, `inbox/drawings/`,
   `inbox/code/`, `inbox/images/`, and `inbox/documents/`. If it isn't obvious whether an
   item is a project (own page) or a catalog item, or which `set:` it belongs
   to, ask the user before guessing.

2. **Check naming & structure**:
   - Look up CAD111 part numbers in
     [src/data/part-numbers.ts](../../../src/data/part-numbers.ts) and title
     catalog items as `<PART> · <Official Name>` (e.g., `A1003 · Pinion Shaft`).
   - Never create an entry for `A1001` (instructor-supplied arbor
     press frame); list it in the assembly's `labels:` if needed.
   - Verify `set:` slugs against [src/data/sets.ts](../../../src/data/sets.ts).

3. **Convert and place assets**:
   - **Single CAD parts (`.stl` / `.glb`)**: Keep source exports in `cad/`.
     Convert `.stl` with `npm.cmd run stl2glb -- <in.stl> public/models/<slug>.glb`
     (pass `--z-up` if a Fusion 360 export lands on its side).
   - **Assemblies (`.step`)**: Keep source in `cad/`. Convert collapsed STEP
     AP214 files with `npm.cmd run step2glb -- <in.step> public/models/<slug>.glb`
     (add `--split public/models --skip A1001` when generating new designed
     parts). Configure `view:`, `explode:`, and `labels:` in front matter.
   - **Drawings (`.pdf`)**: Move to `public/drawings/<slug>.pdf` and add
     it to the matching project's `sheets:`.
   - **Code projects**: Strip build artifacts (`.o`, binaries, `.git/`) and
     place clean sources under `public/code/<course>/<slug>/`.
   - **Images / Documents**: Place project images in an `images/` folder beside
     their Markdown file with descriptive `coverAlt` / `alt` text. Only copy
     documents into `public/` if they are meant to be published.

4. **Create or update Markdown files** (`src/content/projects/` or
   `src/content/catalog/`):
   Use [templates/project.md](../../../templates/project.md) as the starting
   shape. Remove all HTML comments (`<!-- ... -->`) from the body; put
   write-up reminders in `# Write-up still to add: ...` comments inside the
   front matter.

5. **Restart dev server & render covers**:
   - Restart the background dev server (`astro dev stop`, then
     `astro dev --background`) so Astro registers new content files.
   - Render missing covers with `npm.cmd run covers -- <name>` (or `--force`
     when updating an existing asset), then add `cover:` and `coverAlt:`.

6. **Clean up & verify**:
   - Delete processed files from `inbox/` (never delete `.gitkeep` or
     `inbox/README.md`).
   - Update [docs/improvements.md](../../../docs/improvements.md) with a dated
     check-off if the work resolves an open item.
   - Run `npx.cmd astro check` and `npm.cmd run build` (with
     `ASTRO_TELEMETRY_DISABLED=1` if sandboxed) and confirm zero errors.
