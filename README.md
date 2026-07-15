# Low End — Bass Practice Hub

A practice dashboard for bassists: log sessions, track repertoire through a drag-and-drop board, and keep tempo with a built-in metronome. Built as a portfolio piece to showcase interaction design beyond basic CRUD — drag-and-drop, animated data viz, and a custom analog-style tempo dial.

## Stack
- React 19 + Vite
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion — page transitions, modal, nav indicator
- Recharts — weekly practice bar chart, repertoire status donut
- @dnd-kit/core — drag-and-drop song board
- lucide-react — icons
- Data persists to `localStorage`, no backend required

## Getting started
```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build to dist/
npm run preview    # preview the production build
```

## Design notes
The visual language is built around an amp cabinet: warm near-black wood tones, brass hardware accents, and a mono typeface for numeric readouts (tempo, dates, stats) that echoes a tuner's digital display. The signature element is the analog tempo dial on the Overview tab — a swinging needle with real click-track audio and tap-tempo detection.

## Structure
```
src/
  components/     UI components (Sidebar, TempoWidget, SongBoard, PracticeHeatmap, ProgressCharts, ...)
  context/        DataContext — localStorage-backed state for songs & sessions
  data/           Seed data used on first load
  index.css       Design tokens (CSS variables) + Tailwind import
```

## Ideas for extending it
- Swap localStorage for a small FastAPI backend + SQLite
- Add per-song practice history / notes
- Export practice log as CSV
- Add a real audio-recorded playback for tempo reference tracks
