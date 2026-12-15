# Anjana: The Series

A streaming-style portfolio built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production check

Deploy: push to GitHub and import into Vercel. No environment variables.

## Before you publish: edit `src/content/portfolio.ts`
- [ ] `email`, `linkedin`, `github` (buttons stay hidden while empty)
- [ ] `resume`: PDF in `public/`
- [ ] BookInn and ShoeKy descriptions (placeholders)
- [ ] Project `tags`, `live` and `repo`
- [ ] Check the experience lines and top picks match your resume

## Design decisions
- **Content separate from UI.** One typed data file.
- **Server first.** Sections are server components where they need no state.
- **Viewer profiles are configuration** (`src/lib/sections.ts`): each only reorders sections.
- **No animation or UI library.** CSS animations, scroll-snap rails, native `<dialog>`.
- **Accessibility.** Keyboard operable, visible focus, reduced-motion respected.

## Known trade-off
The opening runs on the client, so the first server HTML is the intro screen and section
content is not in it. If search ranking matters, render the page always and show the
intro and profile picker as overlays.
