import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from './ui.jsx'

const links = [
  ['The problem', '#problem'],
  ['Our solution', '#solution'],
  ['How it works', '#how'],
  ['Platform', '#platform'],
  ['Impact', '#impact'],
  ['Responsible AI', '#about'],
]

export default function Footer() {
  return (
    <footer className="bg-navy-dark px-4 py-12 text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_1fr] lg:gap-16">
          <div>
            <Link to="/" aria-label="CIVIQ home"><Logo light /></Link>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-slate-300">Civic intelligence for understanding recurring public-service problems and supporting better decisions.</p>
          </div>
          <nav aria-label="Footer">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.15em] text-slate-300">Explore</p>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-sm sm:grid-cols-1">
              {links.map(([label, href]) => <li key={href}><a href={href} className="transition-colors hover:text-white">{label}</a></li>)}
            </ul>
          </nav>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[.15em] text-slate-300">Demo environment</p>
            <p className="max-w-prose text-sm leading-relaxed">CIVIQ is a hackathon prototype. All records are synthetic, and the platform is not connected to a government system.</p>
            <Link to="/demo" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-200 hover:text-white">Open demo <ArrowUpRight size={14} /></Link>
          </div>
        </div>
        <p className="pt-5 text-xs text-slate-500">Built for PromptWars 2026 x DevLinkHub.</p>
      </div>
    </footer>
  )
}
