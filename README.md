# Hirsch's — Connected Commerce Analytics

An operational analytics dashboard prototype for Hirsch's, designed as the data tool that would live behind the 2026 strategy pitch.

Where the previous dashboard was a *narrative pitch tool*, this one is a *working analytics surface* — the kind Richard, Devashen, or a branch manager could open on a screen at 9am to see what's happening across the connected Hirsch's network.

## Five tabs

1. **Overview** — KPI strip, measured vs. influenced revenue trend, channel mix, funnel, operational alerts
2. **Customer journey** — multi-touch sample journeys, attribution comparison, touchpoint counts
3. **Branches** — branch performance table, digital influence share, target attainment
4. **WhatsApp** — funnel, SLA, top topics, branch-level performance
5. **Intelligence plays** — six WhatsApp customer plays with status, conversion, revenue, opportunity sizing

## All figures are illustrative

Numbers are calibrated to a ~R200M independent appliance retailer with a strong store and service network across South Africa. They demonstrate what would be possible with a connected, measured commerce stack — not a claim about current Hirsch's data.

## Deploy to Vercel

### Drag-and-drop
1. Unzip the folder
2. Go to [vercel.com/new](https://vercel.com/new)
3. Drag the `hirsch-analytics` folder onto the page
4. Click Deploy

### Via GitHub
Push the folder to a repo, then import on Vercel. Auto-detected as Next.js.

### Local
```bash
npm install
npm run dev
```

## Tech

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- All charts and visualizations are custom SVG — no external chart library, instant load
