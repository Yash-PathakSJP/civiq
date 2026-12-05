# CIVIQ: Civic Intelligence Platform (hackathon prototype)
React + Vite + Tailwind + React Router + Recharts + Lucide. All data is synthetic.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # output in dist/

## Flow
/  (landing)  ->  /demo  (one-click Demo Officer)  ->  /dashboard  (6 modules)

| Route | Page |
|---|---|
| / | Landing page (9 sections) |
| /demo | Demo access |
| /dashboard | Overview |
| /dashboard/issues | Issue Intelligence |
| /dashboard/root-cause?c=C-101 | Root Cause Analysis |
| /dashboard/actions | Action Centre |
| /dashboard/interventions | Intervention Tracker |
| /dashboard/data | Data Explorer |

Demo data lives in `src/data/demo.js`; shared state in `src/context/DemoDataContext.jsx`.
Deploy: `public/_redirects` makes routes work on Cloudflare Pages.
