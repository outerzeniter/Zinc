# Zinc

A sci-fi styled static website built with [Next.js](https://nextjs.org) and
[Arwes](https://github.com/arwes/arwes).

## Running it

Needs Node.js 20.9 or newer.

```sh
npm install
npm run dev        # development server at http://localhost:3000
npm run build      # static site, written to ./out
npm start          # serve ./out locally
npm run typecheck
```

`out/` can be uploaded to any static host. If the site won't sit at the root of
its domain, set the folder when building: `BASE_PATH=/Zinc npm run build`.

## Publishing

`.github/workflows/publish.yml` builds every pull request, and publishes `main`
to GitHub Pages at <https://outerzeniter.github.io/Zinc/>. It needs **Settings >
Pages > Source** set to **GitHub Actions**. The workflow reads the site's folder
from that setting, so moving to a custom domain needs no code change, only a new
run of the workflow.

Use `next/link` for links between pages. It adds the folder; a plain
`<a href="/...">` or `<img src="/...">` does not.

## Where things live

- `src/pages/`: one file per route (Next.js Pages Router).
- `src/components/home/`: the home page. Its text and button links are in
  `content.ts`, including the clickable Circuit, the pictures of the game and its features.
- `src/content/game.json`: every item, boss, creature and map, copied from the game.
- `src/images/`: pictures of the game.
- `src/components/circuit/`: the Circuit map, shared by the home page and the
  feature pages.
- `src/ui/`: visual components. This is the only place that imports Arwes.
- `src/styles/globals.css`: colours, fonts and base styles. Values marked "guess"
  were picked by eye.
- `/style-guide/`: a sample page that shows every shared piece.

## After the game changes

1. `node scripts/import-game.mjs <folder of the Zincintic repository>` copies the
   items, bosses, creatures, maps and numbers into `src/content/game.json`.
2. Set `version` in `src/content/site.ts` once that version is published under
   Releases in the Zincintic repository. The download button points to its timer.
3. Replace the pictures in `src/images/` if the game looks different now.

## Building a page

Wrap the page in `SiteShell`, which adds the background, header and footer:

```tsx
<SiteShell header={{ brand: 'Zinc', links, current: '/' }} footer={{ left: 'Zinc' }}>
  <GlowHeading>Headline</GlowHeading>
  <CutButton href="/somewhere/">Go</CutButton>
</SiteShell>
```

Pass `useReducedMotion()` as `disabled` to any Arwes `Animator` you add, so
visitors who prefer reduced motion see the finished state right away.

## Adding a feature page

Add an entry to `src/content/features.ts`. It becomes a page at
`/features/<slug>/` and a tab on every feature page. Sections come in eight
layouts: `split` (illustration beside text), `columns` (illustration above text
columns), `cards` (framed cards with an illustration each), `sessionClasses` (the
session length slider), `gear` (items or creatures from the game), `shots` (pictures of the game), `picture` (one wide picture) and `codex` (every item, from `src/content/codex.ts`).

Illustrations are listed in `src/components/features/illustrations.tsx` and
the line art of the roadmap in `items.tsx` beside it. `GameArt` draws the text art
of the game itself. Shared movement for both is in
`art.module.css`, which stays still for visitors who prefer reduced motion.

## Roadmap

`src/content/roadmap.ts` lists what is made and then what is planned, each with its
Circuit and items. The page is at `/roadmap/`. Leave out dates until they
are certain.

## Constraints

- **Arwes is no longer maintained.** It is pinned to an exact version. Pages
  import from `@/ui`, never from `@arwes/react`, so it can be replaced later.
- **Stay on React 18 and Next.js 16.** Arwes requires React 18, and Next.js 17
  will drop it. `next build` prints a deprecation warning about this.
- **Use the Pages Router, not `app/`.** The App Router runs on React Server
  Components and Next.js's own React 19 build, and Arwes supports neither.
- **Leave `reactStrictMode` off.** Arwes does not work with strict mode.
