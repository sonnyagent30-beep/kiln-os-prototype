# Kiln OS — prototype

A front-end prototype of a manufacturing operating system, built as a portfolio piece.

**This is a concept, not a real system.** There is no server, no database and no authentication.
The company (Northline Paints), its people, customers, orders and every figure are invented so the
screens have something realistic to render.

## What it demonstrates

| Screen | What it shows |
| --- | --- |
| Overview | The numbers that start the day, and the three things that need a decision |
| Production | Runs on the floor, process vs status, and holds carrying a reason |
| Sales & quotes | A quote assembled from line items, parked when it needs approval |
| Stores | Stock with reorder points and days of cover |
| Dispatch | Delivery notes, trucks and drivers, with gaps visible early |
| People | Departments, workload, and how a handoff becomes a named person |
| About | What the prototype is and deliberately is not |

## Stack

Next.js 16 with `output: "export"` — a fully static build, no runtime. React 19, TypeScript,
hand-written CSS. Deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev
npm run build   # writes a static site to out/
```

`basePath` is set to `/kiln-os-prototype` in `next.config.mjs` to match the Pages URL. Change it
there if you deploy somewhere else, and update the icon path in `src/app/layout.tsx` to match.

## Conventions

- **Counts are derived, never typed.** `src/data/demo.ts` exports a `counts` object computed from the
  data arrays. Screens read from it, so a KPI cannot disagree with the table beneath it.
- **Process is not status.** Dispersion / bead mill / filling are processes; running / held / complete
  are statuses. They get separate columns.
- **Nothing is hidden.** The prototype banner is on every screen, and the About page lists what is
  deliberately missing.
