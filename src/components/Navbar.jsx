import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo, Cta } from './ui.jsx'
const links = [['Home', '#home'], ['The Problem', '#problem'], ['Our Solution', '#solution'], ['How It Works', '#how'], ['Platform', '#platform'], ['About', '#about']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <Link to="/" aria-label="CIVIQ home"><Logo light /></Link>
        <ul className="hidden items-center gap-6 text-sm text-slate-200 lg:flex">
          {links.map(([t, h]) => <li key={h}><a href={h} className="hover:text-white">{t}</a></li>)}
        </ul>
        <div className="hidden lg:block"><Cta>Explore Dashboard</Cta></div>
        <button className="text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="space-y-1 border-t border-white/10 px-5 pb-4 lg:hidden">
          {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2 text-slate-200">{t}</a>)}
          <Cta>Explore Dashboard</Cta>
        </div>
      )}
    </header>
  )
}
