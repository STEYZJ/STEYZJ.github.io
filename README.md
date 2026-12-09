# STEYZJ.github.io

Personal GitHub Pages site for [Kyabia / STEYZJ](https://github.com/STEYZJ).

## Stack

Every piece of UI comes from an existing component library — nothing is a
hand-rolled widget.

- **[shadcn/ui](https://ui.shadcn.com)** (new-york style) — buttons, cards,
  badges, tabs, sheet, dropdown menu, tooltip, avatar, separator, sonner.
  Components live in `src/components/ui` and are added from the registry, not
  written from scratch.
- **[Bencho](https://bencho.dev)** — interactive React blocks from its
  shadcn-compatible registry, copied verbatim into `src/components/bencho`.
  The hero canvas uses the free `particles` block, released under the MIT
  licence.
- **Tailwind CSS v4** with one shared token set in `src/styles.css`, so shadcn
  primitives and Bencho blocks read the same ink, surface and radius scale.
- Self-hosted Plus Jakarta Sans (`@fontsource-variable`) — no external font CDN.

## Structure

```
src/
  components/ui/      shadcn/ui primitives (registry copies)
  components/bencho/  Bencho blocks (registry copies) + shared tokens
  components/         site chrome: header, footer, theme provider, headings
  sections/           hero, projects, focus, stack, contact
  lib/content.ts      zh/en copy
  lib/utils.ts        cn()
```

## Adding components

The project has a `components.json`, so registry items can still be added:

```bash
npx shadcn@latest add https://bencho.dev/r/<block>.json
npx shadcn@latest add <component>
```

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Publish to Branch Root

GitHub Pages may serve this user site from the `main` branch root. To refresh the
committed static files for that mode:

```bash
npm run publish:root
```

The project also includes `.github/workflows/deploy.yml` for GitHub Actions based
Pages publishing.
