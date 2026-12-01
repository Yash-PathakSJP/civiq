import { Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft, MapPinned, SearchCheck, ShieldCheck } from 'lucide-react'
import { Logo } from '../components/ui.jsx'

const highlights = [
  [MapPinned, 'Track Public Issues'],
  [SearchCheck, 'Identify Root Causes'],
  [ShieldCheck, 'Prevent Recurrence'],
]

// Subtle civic skyline: dome, arches and towers (decorative only)
const Skyline = () => (
  <svg viewBox="0 0 600 120" className="w-full text-white/10" fill="currentColor" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
    <rect x="0" y="100" width="600" height="20" />
    <rect x="40" y="70" width="50" height="30" /><rect x="52" y="55" width="26" height="15" />
    <path d="M130 100V72h90v28z" /><path d="M145 72a30 30 0 0 1 60 0z" /><rect x="173" y="30" width="4" height="12" />
    <rect x="240" y="50" width="16" height="50" /><path d="M240 50l8-16 8 16z" />
    <rect x="280" y="64" width="110" height="36" />
    {[292, 318, 344, 370].map((x) => <path key={x} d={`M${x} 100V84a8 8 0 0 1 16 0v16z`} className="fill-navy" />)}
    <rect x="410" y="55" width="16" height="45" /><path d="M410 55l8-14 8 14z" />
    <rect x="450" y="76" width="60" height="24" /><path d="M460 76a20 20 0 0 1 40 0z" />
    <rect x="530" y="82" width="40" height="18" />
  </svg>
)

export default function DemoAccess() {
  return (
    <main className="login grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
      {/* Left: identity */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-teal-dark px-6 py-8 text-white sm:px-8 sm:py-10 md:px-14 lg:py-14">
        <div>
          <Logo light />
          <p className="mt-1 text-sm text-slate-300">Civic Intelligence Platform</p>
        </div>
        <div className="my-12 max-w-lg lg:my-0">
          <h1 className="max-w-[13ch] text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl">Smarter governance. A better tomorrow.</h1>
          <p className="mt-5 max-w-prose text-base leading-relaxed text-slate-300 sm:text-lg">
            CIVIQ transforms scattered public grievances into actionable intelligence, helping identify recurring issues, understand possible root causes, and support preventive civic action.
          </p>
          <ul className="mt-8 space-y-3">
            {highlights.map(([Icon, label]) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cyan-200"><Icon size={18} /></span>
                <span className="font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="-mx-8 -mb-10 md:-mx-14 lg:-mb-14"><Skyline /></div>
      </section>

      {/* Right: demo access */}
      <section className="flex flex-col bg-slate-50 px-5 py-7 sm:px-8 sm:py-8 md:px-14">
        <Link to="/" className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-teal hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-amber">
          <ArrowLeft size={16} /> Back to website
        </Link>
        <div className="mx-auto my-10 flex w-full max-w-md flex-1 flex-col justify-center lg:my-0">
          <div className="rounded-card border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
            <Logo />
            <h2 className="mt-8 text-3xl font-bold tracking-tight text-navy">Welcome to CIVIQ</h2>
            <p className="mt-1 font-medium text-teal">Access the Civic Intelligence Dashboard.</p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Explore how CIVIQ identifies recurring civic issues and recommends preventive action through intelligent grievance analysis.
            </p>
            <Link
              to="/dashboard"
              className="mt-8 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 font-semibold text-white shadow-sm shadow-teal/20 transition hover:bg-teal-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2"
            >
              Continue as Demo Officer <ArrowRight size={18} />
            </Link>
            <p className="mt-4 text-center text-sm text-slate-500">No account required · Demo environment</p>
            <p className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-amber-tint px-3 py-2 text-xs font-semibold text-amber-dark">
              <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" /> Demo environment: sample data only
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
