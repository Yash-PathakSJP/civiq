import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

export const Logo = ({ light = false }) => (
  <span className={`inline-flex items-center gap-2.5 text-lg font-extrabold tracking-[.13em] ${light ? 'text-white' : 'text-navy'}`}>
    <svg width="34" height="34" viewBox="0 0 36 36" className="shrink-0" aria-hidden="true">
      <rect x="1" y="1" width="34" height="34" rx="11" className="fill-teal" />
      <path d="M9 26V18a9 9 0 0 1 18 0v8M13 26v-7a5 5 0 0 1 10 0v7" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8 27h20" stroke="rgb(var(--civiq-amber))" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="18" cy="12" r="1.3" className="fill-white" />
    </svg>
    CIVIQ
  </span>
)

export const Wrap = ({ id, className = '', children }) => (
  <section id={id} className={`scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 ${className}`}>
    <Reveal className="mx-auto w-full max-w-6xl">{children}</Reveal>
  </section>
)

export const Eyebrow = ({ children, light = false }) => (
  <p className={`mb-3 text-xs font-bold uppercase tracking-[.16em] ${light ? 'text-cyan-200' : 'text-teal'}`}>{children}</p>
)

export const H2 = ({ children, light = false }) => (
  <h2 className={`max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{children}</h2>
)

export const Lead = ({ children, light = false }) => (
  <p className={`mt-4 max-w-prose text-base leading-relaxed sm:text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>{children}</p>
)

export const Card = ({ children, className = '' }) => (
  <div className={`rounded-card border border-slate-200/90 bg-white p-5 shadow-card sm:p-6 ${className}`}>{children}</div>
)

export const IconBox = ({ icon: Icon, tone = 'teal' }) => (
  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
    tone === 'amber' ? 'bg-amber/15 text-amber-dark' : tone === 'risk' ? 'bg-risk/10 text-risk-dark' : 'bg-teal/10 text-teal'
  }`}>
    <Icon size={20} />
  </span>
)

export const Cta = ({ to = '/demo', href, ghost = false, light = false, onClick, className = '', children }) => {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 ${
    ghost
      ? light ? 'border border-white/35 text-white hover:bg-white/10' : 'border border-teal text-teal hover:bg-teal/5'
      : 'bg-teal text-white shadow-sm shadow-teal/20 hover:-translate-y-0.5 hover:bg-teal-dark'
  } ${className}`

  return href
    ? <a href={href} onClick={onClick} className={classes}>{children}</a>
    : <Link to={to} onClick={onClick} className={classes}>{children}</Link>
}
