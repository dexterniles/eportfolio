# Site improvements

What's still to do on the site. Check items off as they ship, with a dated note; finished items
are cleared out from time to time (the last cleanup was Nov 23 2026). What was done and why is in
the Git history (`git log`).

## Coursework & CAD111 polish

- [x] **Restructure Home, Portfolio, and Course pages for employers** *(Dec 1, 2026)*: Home now features
      `A1000` in the hero + Résumé button + 4 discipline flagship cards; Portfolio curates 11 projects across 4
      categories; CAD111/CIS158 put assemblies, drawings, and final project first, compact sub-assembly parts,
      and move outcomes & competencies to the bottom of the course page.
- [x] **Syllabi outcomes for remaining courses** *(Dec 1, 2026)*: Extracted course outcomes and Gen. Ed.
      competencies from all seven Bristol syllabi into `src/data/courses.ts` (rendered at the bottom of
      each course page).
- [ ] **Waiting on exports:** the metric drawing template, and other special models
      (configurations, design tables).
- [ ] **Template fixes in SolidWorks** (from the Nov 23 upload), then re-export the PDFs to the inbox:
  - The B template's revision table is empty and its REV box is blank; the A template has
    revision A (11/8/2026).
  - The A template's revision A row has no description (e.g. "Initial release").
  - Optional: the tolerance note says "ANSI Y14.5"; the current name is ASME Y14.5.
- [ ] **Drawings (later, Dexter's call):** CAD111-0002 to -0004. On the existing drawings, the
      SolidWorks fixes: re-save them on the new IPS template (it already has a revision table and
      spells "MATERIAL" right; the current sheets say "MATERAIL"), all-caps text, a section or detail
      view on CAD111-0001, and balloons on the C1000 exploded view.

## Content

- [ ] **Write-ups for 33 project pages.** Each has a `# Write-up still to add: …` line in its front
      matter: 29 CAD111 models, both assemblies, and both templates. Most CAD111 pages are a viewer
      and a spec table, which is the main reason they feel thinner than the CIS158 pages.

## Site

- [ ] **One layout for every project page.** Title, main media (3D model, drawing, or terminal),
      a facts box (the CAD spec table, or a CIS158 project's language, files, and unit), then the
      write-up under the same headings (Overview · How I built it · What I learned), then
      attachments. From the Nov 23 review; keep the current look.
- [ ] **Matching card covers.** Put CIS158's terminal covers on the same panel as the CAD renders,
      so cards on the two course pages look like a set.
- [x] **Per-project share previews** *(Dec 3, 2026)*: `Base.astro` now uses each project's `cover` image
      (and `coverAlt`) for its `og:image` meta tags, falling back to `/og.png` elsewhere.
- [ ] **Multi-sheet drawings on iPhone.** Embedded PDFs show only page 1 on iPhone. Fine for
      one-sheet drawings; switch to a page-by-page image view if a multi-sheet drawing is added.

## Tabled

- **Terminal covers and C sample-run captures.** Rebuild them if new C projects come up; compiling
  C code on this PC needs `gcc` and `make` (WSL). The current C project header images are 1200 px
  wide and slightly soft on 2×+ displays.
- **three.js r187** (held back Nov 9): Context7's docs only go to r186, and three.js can break
  APIs in any release, so upgrade with the r187 migration notes.
- **TypeScript 7** (held back Nov 9): a new major version; confirm `@astrojs/check` and Astro's
  tooling work with it before upgrading.
