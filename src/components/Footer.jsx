import { Logo } from './ui.jsx'
const links = [['Problem', '#problem'], ['Solution', '#solution'], ['How It Works', '#how'], ['Platform', '#platform'], ['About', '#about']]
export default function Footer() {
  return (
    <footer className="bg-[#0d1f31] px-5 py-10 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div><Logo light /><p className="mt-1 text-sm text-slate-300">Civic Intelligence Platform</p><p className="mt-3 max-w-xs text-sm">An AI-assisted intelligence layer for finding recurring public-service problems and preventing repeats.</p></div>
        <nav aria-label="Footer"><ul className="space-y-2 text-sm">{links.map(([t, h]) => <li key={h}><a href={h} className="hover:text-white">{t}</a></li>)}</ul></nav>
        <p className="text-sm">Built for PromptWars 2026 x DevLinkHub. CIVIQ is a hackathon prototype. Demo data is synthetic and the platform is not connected to any government system.</p>
      </div>
    </footer>
  )
}
