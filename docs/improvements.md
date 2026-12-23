# Site improvements

What's still to do on the site. Check items off as they ship, with a dated note; finished items
are cleared out from time to time (the last cleanup was Nov 23 2026). What was done and why is in
the Git history (`git log`).

## Site

- [x] **Projects-first restructure** *(Dec 23, 2026)*: 54 pages down to 10 (Home, Projects, About, Coursework, and six
      project pages), with redirects from the old addresses.
- [x] **Gallery theme** *(Dec 23, 2026)*: replaced the blueprint look (grid paper, mono labels, crop marks) with white
      pages, one panel color, Figtree, and one accent. Contact moved to the footer of every page. Coursework is now a
      section on Home for CAD111 and CIS158 only; the practice parts and small C programs came off the site, but their
      source is still in `cad/` and `public/code/`.
- [x] **Résumé** *(Dec 23, 2026)*: new PDF, with the About page updated to match (CompuCraft, unit volumes, the
      Flask network tool, IT and AV skills).
- [ ] **New project pages:** DR-Z400S conversion and ESP32 instrument display. Waiting on photos and notes; both are
      on Home and About as text for now.

## Drawings (fixes in SolidWorks, then re-export the PDFs to the inbox)

- [ ] **C1000 assembly drawing** (on the C-clamp page): "MATERAIL" should be "MATERIAL", and the exploded view needs balloons.
- [ ] **CAD111-0001 block drawing** (not on the site until fixed): same spelling fix; add a section or detail view.
- [ ] **Pressure plate drawing** (not on the site until fixed): the title block says inches but the part is in mm, and it
      has a company-name placeholder and blank tolerances.
- [ ] **Templates:** the B template's revision table and REV box are empty, the A template's revision A has no
      description, and the tolerance note could say ASME Y14.5 instead of ANSI.

## Tabled

- **Terminal covers and C sample-run captures.** Rebuild them if new C projects come up; compiling
  C code on this PC needs `gcc` and `make` (WSL). The current C project header images are 1200 px
  wide and slightly soft on 2×+ displays.
- **three.js r187** (held back Nov 9): Context7's docs only go to r186, and three.js can break
  APIs in any release, so upgrade with the r187 migration notes.
- **TypeScript 7** (held back Nov 9): a new major version; confirm `@astrojs/check` and Astro's
  tooling work with it before upgrading.
