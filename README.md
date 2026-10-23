# Ey kor ban

_Spin it, win it!_ A playful decision maker: add your options, then spin a wheel or pull a slot-machine lever and let fate decide.

Built with Next.js (App Router), React 19, Tailwind CSS v4, Motion and shadcn/ui.

## Getting started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script      | What it does             |
| ----------- | ------------------------ |
| `bun dev`   | Start the dev server     |
| `bun run build` | Production build     |
| `bun start` | Serve the production build |
| `bun run lint`  | Run ESLint           |

## Routes

| Path             | Page                                   |
| ---------------- | -------------------------------------- |
| `/`              | Home — hero + spinner picker           |
| `/spinner`       | Spinner picker on its own              |
| `/spinner/wheel` | Classic spinning wheel                 |
| `/spinner/slot`  | Slot machine                           |
| `/about-us`      | Team, support info and roadmap         |
| `/work`          | Partner projects                       |

## Project structure

```
src/
  app/                  Routes only — thin page.tsx files that export metadata
  components/
    layout/             Header, Footer (rendered once in app/layout.tsx)
    providers/          Client-side wrappers (SmoothScroll)
    home/               Home page sections
    about/              About page sections
    work/               Works page sections
    spinner/            Wheel + slot machine and their shared pieces
    ui/                 shadcn/ui components
  hooks/                Reusable hooks (entries + localStorage, confetti)
  data/                 Static content (team, projects, roadmap)
  lib/                  Utilities
public/assets/          Images
```

Import from `src` with the `@/` alias, e.g. `import Header from "@/components/layout/Header"`.

## Styling

Brand colors are Tailwind theme tokens defined in `src/app/globals.css`, so use them as regular classes (`bg-ink`, `text-navy`, `border-mint/30`):

| Token       | Hex       |
| ----------- | --------- |
| `ink`       | `#2D2D2D` |
| `mint`      | `#4ECDC4` |
| `coral`     | `#FF6B6B` |
| `sun`       | `#EEB211` |
| `navy`      | `#1A2B56` |
| `navy-deep` | `#091F5B` |
| `crimson`   | `#D50F25` |
| `tangerine` | `#E67E56` |
| `cream`     | `#FCF9F3` |
| `butter`    | `#FFF9E6` |
