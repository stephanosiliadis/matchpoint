# Matchpoint

A personal tennis match journal and career statistics dashboard, styled after
professional ATP tournament sites. Record every match — tournament, round,
players, set scores, and stats — and Matchpoint automatically derives the
winner, tracks your career record, and surfaces career bests.

## Features

- **Dashboard** — animated career win-rate ring, headline stats, recent matches
- **Matches** — searchable/filterable match history (result, tournament, year), responsive table on desktop and cards on mobile
- **Add / Edit Match** — dynamic sets (1–7), optional tiebreak scores, full match statistics, automatic winner calculation
- **Flexible scoring** — no fixed "first to 6 games" rule, so alternate formats (Fast4, pro sets, etc.) work; only requires a non-tied score per set
- **Walkovers / retirements** — mark a match as ended early and record who won by walkover, which still counts toward your win/loss record
- **Flexible rounds** — common presets (Round Robin/Group Stage, Qualifying, Round of 128 down to Final) plus a free-text "Custom…" round for anything else
- **Statistics** — match record, performance averages, and career bests (most aces/winners, fewest double faults/unforced errors, best win streak)
- **Tournaments** — matches grouped by tournament with win/loss record and best round reached
- **Settings** — set your player name, used as "Player 1" on new matches
- Delete confirmation, empty states, loading skeletons, and a 404 page

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Server Actions, Server Components)
- **UI:** [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com), custom ATP-inspired design tokens (navy + tennis-ball palette)
- **Components:** Hand-built shadcn-style primitives on [Radix UI](https://www.radix-ui.com) + [class-variance-authority](https://cva.style)
- **Fonts:** Self-hosted [Inter](https://www.npmjs.com/package/@fontsource/inter) (UI) and [JetBrains Mono](https://www.npmjs.com/package/@fontsource/jetbrains-mono) (scores/stats) via `@fontsource`
- **Icons:** [lucide-react](https://lucide.dev)
- **Persistence:** JSON-file-backed data store (`lib/store.ts`), isolated behind a small async API so it can be swapped for a real database later without touching the UI

## Getting Started

Requires Node.js 20.9+ (matches Next.js 16's minimum).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Data is stored locally in
`data/db.json`, which is created automatically on first run and is git-ignored.

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```

## Project Structure

```
app/
├── actions.ts              # Server actions: create/update/delete match, update settings
├── page.tsx                 # Dashboard
├── matches/
│   ├── page.tsx              # Match list (search + filters)
│   ├── new/page.tsx           # Add match
│   └── [id]/
│       ├── page.tsx            # Match detail
│       └── edit/page.tsx        # Edit match
├── statistics/page.tsx       # Career + performance statistics, career bests
├── tournaments/
│   ├── page.tsx               # Tournament list
│   └── [name]/page.tsx         # Tournament detail
└── settings/page.tsx         # Player settings

components/
├── ui/           # Hand-built shadcn-style primitives (button, card, dialog, table, ...)
├── layout/       # Sidebar, mobile nav drawer, logo, page header
├── dashboard/    # Career record ring, stat cards, recent matches
├── matches/      # Match card/table, score & result display, stats table, delete dialog
├── match-form/   # Match form, set score input (with tiebreaks), statistics form
└── settings/     # Settings form

lib/
├── types.ts       # Core data types (Match, MatchStatistics, Settings, round presets)
├── match-logic.ts  # Set validation, winner/result derivation, stat comparisons
├── stats.ts         # Career record, performance averages, career bests, tournament summaries
├── store.ts           # JSON-file persistence layer
├── format.ts           # Date/number formatting helpers
└── utils.ts             # `cn()` class-merging helper
```

## Data Model

Match results are always derived, never chosen manually:

- **Sets** just need a non-tied, non-negative score per side (e.g. `6-4`, `4-3`
  with a tiebreak, `7-6(4)`) to accommodate different tournament formats.
- **Winner** is computed from the number of sets each side won.
- **Walkover/retirement** matches record an explicit winner (or no winner, if
  abandoned) and are flagged with `isWalkover`, but still count toward the
  win/loss record.

## Notes on Environment Constraints

This project's UI primitives were hand-written in the style of
[shadcn/ui](https://ui.shadcn.com) rather than scaffolded with its CLI,
since the shadcn component registry wasn't reachable from the sandboxed build
environment this project was created in. Functionally they're equivalent
Radix UI + Tailwind components. Fonts are self-hosted via `@fontsource`
packages for the same reason (no external font CDN dependency).

## Roadmap

Explicitly out of scope for this MVP, per the original product requirements:
authentication/multi-user support, court surface tracking, head-to-head
records, serve statistics (first serve %, break points), performance trend
charts, and data export (CSV/Excel/PDF).
