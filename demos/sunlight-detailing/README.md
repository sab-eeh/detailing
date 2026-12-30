# Sunlight Detailing concept site

Standalone Vite app, deployed as its own Vercel project (`sunlight-detailing`, root directory
`demos/sunlight-detailing`). It shares nothing with the app at the repository root: no Supabase,
no environment variables, no network requests on submit.

- `src/data.ts`: business facts, catalog, prices and the demo calendar. "From" prices are the
  business's own; size factors, add-on prices, durations and open times are samples.
- `src/BookFlow.tsx`: the booking flow from `src/components/site/booking/BookFlow.tsx`, plus boats.
- `src/Hero.tsx`: navigation, theme switch and the hero film (`hero-wide.mp4`, `hero-mobile.mp4`), cut
  from four of the business's reels. `src/Reels.tsx` is the reel strip.
- Photos and videos are from the business's Instagram. The page is `noindex` and labelled a concept.
