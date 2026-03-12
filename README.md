# Greenline Outdoor Co. — Estimate Tool

A full-stack, production-ready landscaping estimating web app built with Next.js 14, TypeScript, Tailwind CSS, Zustand, and jsPDF.

## Features

### Customer-Facing
- **Estimate Wizard** — 4-step guided estimator for maintenance, installation, or one-time services
- **Live Price Range** — Low/expected/high estimate with confidence rating
- **PDF Export** — Download a formatted estimate via jsPDF (client-side)
- **AI Chat Assistant** — Powered by Claude claude-3-haiku-20240307 (falls back to deterministic mock responses)

### Internal Sales Dashboard (access-gated)
- **Quote Builder** — Full line-item quote with labor, materials, equipment, contingency, and tax
- **Gross Margin Display** — Real-time margin indicator per quote
- **Quote Library** — Filter, search, and manage all quotes
- **PDF Proposal Export** — Professional PDF proposal generator
- **Upsell Suggestions** — Context-aware upsell recommendations
- **Pricing Settings** — Adjust all default pricing rates with persistence

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment (optional)

```bash
cp .env.example .env.local
# Edit .env.local with your API keys
```

- `ANTHROPIC_API_KEY` — Optional. Powers the AI chat assistant. Falls back to smart mock responses.
- `NEXT_PUBLIC_INTERNAL_ACCESS_CODE` — Default: `GREENLINE2024`

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Access internal dashboard

Navigate to [http://localhost:3000/internal](http://localhost:3000/internal)
Default code: **GREENLINE2024**

## Project Structure

```
estimate-tool/
├── app/                    # Next.js 14 App Router
│   ├── estimate/           # Customer estimator flow
│   ├── internal/           # Internal sales dashboard
│   └── api/chat/           # AI chat API route
├── components/
│   ├── ui/                 # Design system components
│   ├── layout/             # Header, Footer, InternalNav
│   ├── marketing/          # Landing page sections
│   ├── estimator/          # Estimator wizard components
│   ├── internal/           # Dashboard components
│   └── chat/               # Chat widget
├── data/                   # Static data & seed quotes
├── lib/
│   ├── pricing/            # Pricing engine (pure functions)
│   ├── store/              # Zustand stores (with localStorage)
│   └── utils/              # Currency, PDF, validation helpers
└── public/logo/            # SVG branding assets
```

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Zustand | State management |
| Zod | Form validation |
| jsPDF | PDF generation (client-side) |
| @anthropic-ai/sdk | AI chat (optional) |

## Pricing Engine

The pricing engine in `lib/pricing/` is composed of pure functions with no side effects:

- `maintenance.ts` — Recurring service calculations (mowing, fertilization, aeration, etc.)
- `installation.ts` — Project-based calculations (patio, retaining wall, sod, mulch, etc.)
- `engine.ts` — Orchestrates calculations and returns a complete `EstimateResult`

Pricing is based on realistic landscaping market rates. All values can be adjusted in the internal settings panel.

## Demo Data

The app ships with 6 realistic seed quotes that populate automatically on first load of the internal dashboard:

1. Weekly lawn mowing — residential
2. Full lawn care program — HOA
3. Mulch installation — 15 yards
4. Bluestone patio — 400 sq ft
5. Spring cleanup + fertilization
6. Retaining wall — 50 linear feet

## Build

```bash
npm run build
npm start
```

---

Built for Greenline Outdoor Co. © 2024
