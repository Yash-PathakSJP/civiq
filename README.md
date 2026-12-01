# CIVIQ — Civic Intelligence Platform

CIVIQ is a React prototype that groups synthetic civic complaints into recurring problem areas and presents possible next steps for review. It is a demo only: records and actions are synthetic, root causes are hypotheses to verify, and no information is submitted to a government department.

## Technology

- React 18 and Vite
- React Router
- Tailwind CSS
- Recharts for intervention charts
- Leaflet and React Leaflet with OpenStreetMap tiles (loaded on request)
- Vitest, Testing Library, and ESLint for quality checks

## Project structure

```text
src/
  components/          Shared landing and dashboard components
    dashboard/         Dashboard layout, tables, dialogs, and map
    illustrations/     Lightweight inline SVG illustrations
  context/             Shared demo state
  data/                Synthetic fixtures and pure selectors
  pages/               Landing, demo access, and dashboard routes
  test/                Shared test setup
public/                Static assets and Cloudflare Pages redirects
```

## Local setup

Use Node.js 20 LTS or newer.

```sh
npm ci
npm run dev
```

Vite prints the local development URL after startup. The primary flow is `/` → `/demo` → `/dashboard`; the dashboard also supports direct links to its modules.

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint across the project |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run build` | Create the optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

Run `npm run lint`, `npm test`, and `npm run build` before submitting changes. Tests use a DOM emulator and do not request live map tiles.

## Routes

| Route | Page |
|---|---|
| `/` | Landing page |
| `/demo` | Demo access |
| `/dashboard` | Overview |
| `/dashboard/issues` | Problem groups |
| `/dashboard/root-cause?c=C-101` | Group evidence and possible causes |
| `/dashboard/actions` | Next steps |
| `/dashboard/interventions` | Follow-up |
| `/dashboard/data` | All complaints |

The fixture dataset is in `src/data/demo.js`; reusable, pure filtering and derivation logic is in `src/data/selectors.js`. Shared in-memory actions and search state are provided by `src/context/DemoDataContext.jsx`.

## Deploy to Cloudflare Pages

1. Connect the repository to Cloudflare Pages.
2. Set the build command to `npm run build`.
3. Set the build output directory to `dist`.
4. Use Node.js 20 or newer for the build environment.
5. Deploy. The existing `public/_redirects` file is copied into the build so client-side routes resolve on direct navigation and refresh.

No environment variables or backend services are required for the synthetic demo. Do not deploy real complaint records or rely on this client-only prototype for authentication, authorization, or secure data handling.
