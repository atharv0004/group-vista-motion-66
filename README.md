# Economic Group Website

Corporate web application for **Economic Group** (`economicgroup.in`), showcasing its three Pan-India business divisions:

- **Economic Logistics** — Road (FTL/PTL), Air, Sea Freight, Warehousing, and GPS/MIS tracking
- **Economic Enterprises** — Manpower solutions, Commodity trading, Equipment support, and Financial/Strategic advisory
- **Economic Enviro Solutions** — Pan-India waste management, Site assessment, Climate solutions, and Certified destruction services

## Tech Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn/ui (Radix UI)
- **Motion & Maps:** Framer Motion, Leaflet (`react-leaflet`)
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Deployment:** Vercel (SPA routing configured in `vercel.json`)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your EmailJS credentials:
   ```bash
   cp .env.example .env
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:8080/`.

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the codebase

## Project Structure

- `src/pages/` — Route pages (`Index`, `LogisticsHome`, `EnterprisesHome`, `EnviroHome`, `About`, `Contact`, `NotFound`)
- `src/components/` — Shared layout (`Navbar`, `Footer`, `ScrollToTop`) and domain components (`CategoryHero`, `CategoryMission`, `ServicePage`, `CategoryClients`, `CompanySlider`, `AchievementsSection`, `IndiaMap`)
- `src/data/divisions.ts` — Centralized data for all three business divisions
- `src/hooks/` — Custom hooks (`use-page-meta`, `use-toast`, `use-mobile`)
- `PROJECT_LOG.md` — Plain-English log of all updates made to the project
