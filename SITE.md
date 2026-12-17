# tipchip site: layout and design rules

Adapted from Site Kit v3 (`assets/docs/site-kit-v3.zip`) for this Next.js app.
The design tests in `tests/` enforce everything below: run `npm run test:design`.

## Screens and breakpoints

- **Design size: 1920 × 950** (a maximised browser on a 1920 × 1080 screen). Content is **1600px** wide there (`.container`).
- **Above 1920 the page scales**: every size is in `rem` and the root font size grows with the window
  (`globals.css`): 2K (2560) ×1.33, 3K (2880) ×1.5, 4K (3840) ×2. No breakpoints above 1920.
- **Below 1920 the page steps** at **1600 / 1440 / 1200 / 1024 / 768 / 420 / 390 / 320**.
  Each number is the first width of its tier, written `@media (width < N)` directly under the rule it changes.
  A tier's values must work at its narrowest window (e.g. the `width < 1600px` values must fit at 1440).
  1440 was added to the agreed list for 1366–1536 laptops.
- What changes where: below 1024 the nav becomes the burger menu and two-column sections stack;
  below 768 card grids go to one column; below 420 phone type and spacing.
- Height queries are allowed for fitting the first screen (the hero card on short laptop windows).

## Units and values

- `rem` for every size (16px = 1rem). `px` only for 1–3px borders and outlines.
- No `clamp()` and no `vw` sizes. Exception: fit-to-width display lines (the hero title, the pilot dates)
  are sized from their own column with container units (`cqi`).
- Colours, spacing steps and radii live as custom properties in `app/globals.css`.

## Type

- Headings and display numerals: Plus Jakarta Sans (`--font-display`).
- Paragraphs, links, buttons, forms: **Manrope at -0.02em** (`--font-text`).
- Roles in `globals.css`: `.displayTitle` (every h2, one size per tier), `.titleText` (h3), `.leadText`, `.smallText`, `.eyebrow`.
- Deliberate exceptions to one-heading-size: the hero h1, the pilot dates and "Say hello."

## Header

Full width: logo against the left gutter, links and Contact us against the right. Solid white, hides on
scroll down and returns on scroll up. Below 1024 a burger opens a full-height menu with the links and Contact us.

## Icons, buttons, motion

- Icons are Lucide only, through `components/ui/Icons.tsx` (a test fails any other SVG except the logo and brand mark).
- The hero smoke (`components/ui/Smoke.tsx`) is one layer: solid Purple along the hero's bottom edge, rising and
  fading to White, with a short soft fade spilling into the next section (no seam). The hero clips sideways only,
  and the section after it sits above the smoke (`position: relative; z-index: 1`).
- White (secondary) buttons hover Purple with White text and a transparent outline.
- The hero stickers are static, lift clear of the card on tablets, and are hidden on phones (below 768).
- A refresh always starts at the top (inline script in `app/layout.tsx`).

## Assets (stand-ins)

- `components/ui/Logo.tsx` (wordmark) and `components/ui/SmileMark.tsx` (mark) are SVG traces of the purple PNGs,
  until the final vector files arrive. Logo colour is `--logo` in `globals.css`.
- `public/images/guards/sipho.webp`: guard photo, cropped for the tip card avatar.

## Checking

- `npm run test:design`: CSS rules, every screen size, the tip card, header and menu behaviour.
  Uses the installed Chrome and reuses a running `next dev` on port 3000 (or starts one).
- `npm run shoot` (dev server running): full-page screenshots of every size into `.shots/`. Open them;
  the tests catch mechanics, not taste.
