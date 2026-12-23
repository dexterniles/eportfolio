# Inbox

Drop new content here, then ask your coding agent to "process the inbox" (or say which folder).
Each file gets checked, converted if needed, moved to its permanent home in the repo,
and added as a project or catalog part (see [docs/adding-work.md](../docs/adding-work.md) for the manual route).
Nothing in these folders is committed or published; only this README and the empty folders are tracked by Git.

| Folder | Drop here | Where it ends up |
| --- | --- | --- |
| `models/` | SolidWorks / Fusion 360 exports: `.STL` for parts (or `.glb`); `.step` for assemblies | Source file → `cad/`, web model → `public/models/`, plus a cover render and a project or catalog entry. Assemblies (STEP AP214, exported collapsed) become multi-color models with an Explode button; a screenshot of your SolidWorks exploded view helps match its directions |
| `drawings/` | Drawing and drawing-template PDFs exported from SolidWorks | `public/drawings/`, plus a picture of the sheet, added to the matching project's `sheets:` |
| `code/` | One folder per assignment with its `.c`/`.h` files, `Makefile`, and sample data | `public/code/<course>/<name>/` after removing build files (`.o`, binaries), plus a project page if it is worth one. Sample runs need gcc and make, which this PC doesn't have yet, so include a pasted run if you want one |
| `images/` | Screenshots, photos, renders (`.png`, `.jpg`, `.webp`, `.svg`) | Next to the project they belong to, or `src/assets/` for site-wide images |
| `documents/` | Syllabi, reports, lab write-ups, a résumé (`.pdf`, `.docx`) | Used as source material; only what you choose to publish gets copied into `public/` |

## Tips
- **Name things clearly.** Part numbers (`C1001.STL`) or what it is (`spur-gear-drawing.pdf`) help match files to projects.
- **Say whether it's a project or a practice part.** Projects get a page; practice parts stay in the repo but aren't shown on the site.
- **Matching files:** a model and its drawing with the same name (`V1003.STL`, `V1003.pdf`) go on the same project page.
- **Code:** build output and `.git` folders are fine to drop in. They're stripped before anything is published.
- **Done items** are removed from the inbox once they're on the site, so whatever's still here hasn't been processed yet.
