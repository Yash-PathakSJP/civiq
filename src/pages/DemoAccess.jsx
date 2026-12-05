import { Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft, MapPinned, SearchCheck, ShieldCheck } from 'lucide-react'
import { Brand } from '../components/dashboard/kit.jsx'
import { clusters } from '../data/demo.js'

const highlights = [[MapPinned, 'Track public issues by locality'], [SearchCheck, 'Explore possible root causes'], [ShieldCheck, 'Watch for recurrence after action']]
const PC = { High: '#C84B4B', Medium: '#D99532', Low: '#2A9DB0' }

export default function DemoAccess() {
  return (
    <main className="grid min-h-screen font-sans lg:grid-cols-[1.1fr_1fr]">
      <section className="relative flex flex-col justify-between overflow-hidden bg-navy px-6 py-8 text-white md:px-14 lg:py-12">
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-teal/25 blur-[110px]" />
        <Link to="/" aria-label="CIVIQ home" className="relative w-fit"><Brand /></Link>
        <div className="relative my-10 max-w-xl lg:my-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[.25em] text-amber">Civic intelligence platform</p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl xl:text-6xl">Understand why it keeps <span className="font-serif-i text-amber">happening.</span></h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-300">Turn scattered complaints into patterns, causes and next steps your team can verify and act on.</p>
          <ul className="mt-8 space-y-3">{highlights.map(([Icon, label]) => <li key={label} className="flex items-center gap-3 text-slate-200"><span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-amber"><Icon size={17} /></span>{label}</li>)}</ul>
        </div>
        <svg viewBox="0 0 380 230" className="relative hidden w-full max-w-xs opacity-90 lg:block" aria-hidden="true">
          <g stroke="#fff" strokeOpacity=".07">{[...Array(8)].map((_, i) => <path key={'h' + i} d={`M0 ${20 + i * 28}H380`} />)}{[...Array(12)].map((_, i) => <path key={'v' + i} d={`M${20 + i * 32} 0V230`} />)}</g>
          <polyline points={clusters.map((k) => k.pos.join(',')).join(' ')} fill="none" stroke="#9fe0ea" strokeOpacity=".5" className="dash-a" />
          {clusters.map((k) => <circle key={k.id} cx={k.pos[0]} cy={k.pos[1]} r="6" fill={PC[k.priority]} stroke="#0A1622" strokeWidth="2.5" />)}
        </svg>
      </section>
      <section className="flex flex-col bg-mist px-5 py-8 md:px-14">
        <Link to="/" className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-navy hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"><ArrowLeft size={16} /> Back to website</Link>
        <div className="mx-auto my-10 flex w-full max-w-md flex-1 flex-col justify-center lg:my-0">
          <div className="fadein rounded-3xl border border-black/5 bg-white p-7 shadow-xl shadow-navy/5 md:p-9">
            <Brand dark />
            <h2 className="mt-8 font-display text-3xl font-extrabold tracking-tight text-navy">Welcome to CIVIQ</h2>
            <p className="mt-2 leading-relaxed text-slate-600">Open the civic intelligence dashboard and explore recurring issues, hotspots and root-cause hypotheses.</p>
            <Link to="/dashboard" className="group mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-amber px-5 py-3.5 font-semibold text-navy transition hover:bg-navy hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2">Continue as Demo Officer <ArrowRight size={18} className="transition group-hover:translate-x-1" /></Link>
            <p className="mt-4 text-center text-sm text-slate-500">No account required · Demo environment</p>
            <p className="mt-6 flex items-center justify-center gap-2 rounded-full bg-navy px-3 py-2 text-xs font-medium text-amber"><span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" /> Demo environment: sample data only</p>
          </div>
        </div>
      </section>
    </main>
  )
}
