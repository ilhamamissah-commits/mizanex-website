# Mizanex — Investor Site

The Intelligence Layer Powering the Circular Economy. A Next.js 15 (App
Router) marketing/investor site for Mizanex, Nurizan's flagship AI
infrastructure platform.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS (custom design tokens — see `tailwind.config.ts`)
- Framer Motion for scroll and load animations
- No WebGL/Three.js dependency — the hero "wireframe globe" and orbital
  ledger ring are pure SVG/CSS, so there's nothing heavy to load and no
  GPU-dependent rendering to break on lower-end devices.

## Getting started

This project was authored offline and has not been installed or built in
this environment (no network access here). To run it:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Structure

```
app/
  layout.tsx       — fonts (Space Grotesk / Inter / JetBrains Mono), metadata
  page.tsx          — assembles Nav + 5 slides + Footer
  globals.css       — resets, scrollbar, focus states, reduced-motion
components/
  Nav.tsx                — sticky nav, scroll-aware
  Hero.tsx                — Slide 1
  ProblemSection.tsx      — Slide 2
  SolutionSection.tsx     — Slide 3 (uses FlowLoop)
  ArchitectureSection.tsx — Slide 4 (layered stack, click-to-expand)
  PackagingSection.tsx    — Slide 5
  Footer.tsx              — closing CTA
  LedgerCore.tsx           — hero signature visual (wireframe globe + orbit ring)
  FlowLoop.tsx             — circular flow diagram, hover-to-trace stages
  SectionShell.tsx         — shared slide scaffold (index rail, grid overlay)
lib/
  utils.ts          — cn() classname helper
```

## Design system

- **Colors**: `void` #05070A, `graphite` #0E131A, `signal-blue` #2FD1FF,
  `signal-green` #4AF2A1, `signal-amber` #FFB25A, `paper` #EAF0F3,
  `mist` #9AA7B2. Defined in `tailwind.config.ts`.
- **Type**: Space Grotesk (display/headlines), Inter (body — matches your
  existing Nurizan convention), JetBrains Mono (data readouts, labels,
  coordinates).
- **Signature motif**: the "Ledger Ring" — an orbiting constellation of
  network nodes around a wireframe globe core in the hero, echoed as the
  circular flow diagram (`FlowLoop`) in the Solution slide. One bold
  element, reused rather than scattered.

## Content notes

- Copy in `ProblemSection` and `Hero` (the readout stats — 1.2M tons,
  48K MRV entries, 312 nodes) is placeholder illustrating the intended
  data-driven tone. Swap in real figures before shipping to investors.
- `Footer.tsx` uses `access@mizanex.com` as a placeholder contact — update
  to your real inbox.
- Company/product names (Mizanex Index™, LIDE™, AshCycle™, Axiom Ledger)
  are used as given in the brief; confirm trademark status before public
  launch if not already cleared.

## Extending

- **Add a real globe**: if you want an actual rotating 3D Earth instead of
  the CSS/SVG wireframe, swap `LedgerCore.tsx`'s sphere markup for a
  `react-three-fiber` + `drei` `<Sphere>` with a wireframe material. Kept
  out by default to avoid a heavy WebGL dependency and possible render
  issues on low-end/mobile devices.
- **Analytics/forms**: the "Request Access" CTAs are currently `mailto:`
  and anchor links. Wire up a real form or CRM webhook in `Footer.tsx` and
  `Nav.tsx` when ready.
