import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo, Cta } from './ui.jsx'

const links = [
  ['Home', 'home'],
  ['The Problem', 'problem'],
  ['Our Solution', 'solution'],
  ['How It Works', 'how'],
  ['Platform', 'platform'],
  ['About', 'about'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)).filter(Boolean)
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (current) setActive(current.target.id)
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setOpen(false)
  const renderLinks = (mobile = false) => links.map(([label, id]) => (
    <a key={id} href={`#${id}`} onClick={mobile ? closeMenu : undefined}
      aria-current={active === id ? 'location' : undefined}
      className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 ${
        active === id ? 'bg-white/10 text-cyan-100' : 'text-slate-300 hover:bg-white/[.07] hover:text-white'
      }`}>{label}</a>
  ))

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-dark/90 text-white shadow-card backdrop-blur-xl">
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main">
        <Link to="/" aria-label="CIVIQ home" className="shrink-0"><Logo light /></Link>
        <div className="hidden items-center gap-1 lg:flex">{renderLinks()}</div>
        <div className="hidden shrink-0 lg:block"><Cta>Explore Dashboard</Cta></div>
        <button className="grid h-10 w-10 place-items-center rounded-xl text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 lg:hidden"
          onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <div id="mobile-navigation" className="mobile-nav-menu border-t border-white/10 lg:hidden" data-open={open}>
        <nav className="mx-auto grid max-w-7xl gap-1 px-4 pb-5 pt-3 sm:px-6" aria-label="Mobile">
          {renderLinks(true)}
          <Cta onClick={closeMenu} className="mt-2">Explore Dashboard</Cta>
        </nav>
      </div>
    </header>
  )
}
