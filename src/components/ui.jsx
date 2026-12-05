import { Link } from 'react-router-dom'
export const Logo = ({ light }) => (
  <span className={`flex items-center gap-2 text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
    <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true"><rect x="1" y="12" width="6" height="10" rx="1.5" fill="#1B7180"/><rect x="10" y="6" width="6" height="16" rx="1.5" fill="#2A9DB0"/><rect x="19" y="0" width="6" height="22" rx="1.5" fill="#D99532"/></svg>
    CIVIQ
  </span>
)
export const Wrap = ({ id, className = '', children }) => (
  <section id={id} className={`scroll-mt-16 px-5 py-16 md:py-20 ${className}`}><div className="mx-auto max-w-6xl">{children}</div></section>
)
export const Eyebrow = ({ children, light }) => <p className={`mb-2 text-sm font-semibold ${light ? 'text-cyan-300' : 'text-teal'}`}>{children}</p>
export const H2 = ({ children, light }) => <h2 className={`max-w-3xl text-3xl font-bold leading-tight md:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{children}</h2>
export const Lead = ({ children, light }) => <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>{children}</p>
export const Card = ({ children, className = '' }) => <div className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</div>
export const IconBox = ({ icon: I, tone = 'teal' }) => (
  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${tone === 'amber' ? 'bg-amber/15 text-amber' : tone === 'risk' ? 'bg-risk/10 text-risk' : 'bg-teal/10 text-teal'}`}><I size={20} /></span>
)
export const Cta = ({ to = '/demo', href, ghost, light, children }) => {
  const c = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber ${
    ghost ? (light ? 'border border-white/40 text-white hover:bg-white/10' : 'border border-teal text-teal hover:bg-teal/5') : 'bg-teal text-white hover:bg-[#165d69]'}`
  return href ? <a href={href} className={c}>{children}</a> : <Link to={to} className={c}>{children}</Link>
}
