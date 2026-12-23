## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.
Restart the dev server after adding new content files or collections; it doesn't pick them up on its own.

## Project notes

- Read [README.md](README.md) for the repo layout and commands, and [docs/adding-work.md](docs/adding-work.md) +
  [inbox/README.md](inbox/README.md) (or the `process-inbox` skill) before processing new work.
- [docs/improvements.md](docs/improvements.md) is the tracking list: check items off and add a dated note when something ships.
- CAD111 part names come from [src/data/part-numbers.ts](src/data/part-numbers.ts): use them in catalog titles
  (`A1003 · Pinion Shaft`) instead of guessing. `A1001` (arbor press frame) was supplied by the instructor and never
  gets its own entry.
- `npm run covers` uses the dev server and Playwright's Chromium (`npx playwright install chromium` on a new machine,
  and again after Playwright updates).
- Check library APIs against current docs with Context7 (`resolve-library-id`, then `query-docs`) rather than memory:
  Astro (`/withastro/docs`), three.js (`/mrdoob/three.js/r186`, matching the installed version), Tailwind v4
  (`/tailwindlabs/tailwindcss.com`), Vercel (`/websites/vercel`).
- Windows shell notes: in PowerShell, invoke `npm.cmd` / `npx.cmd` if script execution policy blocks `.ps1` shims, and
  set `ASTRO_TELEMETRY_DISABLED=1` in sandboxed environments so Astro telemetry doesn't write to `AppData`. In Git Bash,
  set `MSYS_NO_PATHCONV=1` when passing URL paths like `/projects` as command arguments.

## Documentation

Full Astro documentation: https://docs.astro.build

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
