# Portfolio

Japanese-first IT job-hunting portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Scope

- Featured Projects: MannerPath, PulseCue, Tsurimeguri, Barns, WinCook, Share Fit, AIVY, TabFlow
- All Works: Portfolio
- Released on the App Store: PulseCue, Tsurimeguri. MannerPath is still preparing for submission.
- Project images use real app screens, App Store listing images, or README / repository assets only.
- Coursework or weak learning repositories are intentionally not shown.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
```

## Verification

Before committing release-ready portfolio changes, run:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Also inspect these routes in a browser at mobile and desktop widths:

- `/`
- `/projects`
- `/projects/mannerpath`
- `/projects/pulsecue-ios`
- `/projects/tsurimeguri`
- `/projects/wincook`
- `/projects/share-fit`
- `/projects/aivy`
- `/about`
- `/skills`
- `/contact`

## Project data

All project content lives in `src/lib/projects-data.ts`.

- `status` is the visible label. Use `App Store公開中` only together with `appStore`.
- `appStore.url` is set only for apps that can be downloaded now. Check the listing's app name and seller first
  (for example `https://itunes.apple.com/lookup?id=<app id>&country=jp`). It drives the release pill and the official
  App Store badge on the home page, the project list, the detail page and the 3D showcase.
- The 3D iPhone showcase on the home page reads its order and screens from `showcaseEntries` in
  `src/components/home/ios-showcase-static.tsx`; the scroll length and timing scale with the number of entries.
- The App Store badge is Apple's official artwork in `public/images/badges/`; do not edit or recolor it.

## Notes

- Generated files such as `.next`, `node_modules`, and `tsconfig.tsbuildinfo` should not be committed.
- `.codex` workflow and skill files are kept as project-local collaboration notes.
