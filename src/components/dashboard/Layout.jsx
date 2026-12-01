import { useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Network, ListChecks, LineChart, Table2, Bell, Search, Menu, Settings, HelpCircle, X, MapPin, ChevronDown } from 'lucide-react'
import { Logo } from '../ui.jsx'
import { DemoProvider, useDemo } from '../../context/DemoDataContext.jsx'
import { Modal, Btn } from './kit.jsx'
const nav = [['/dashboard', 'Start here', LayoutDashboard, true], ['/dashboard/issues', 'Problem groups', Network, false, '/dashboard/root-cause'], ['/dashboard/actions', 'Next steps', ListChecks], ['/dashboard/interventions', 'Follow-up', LineChart], ['/dashboard/data', 'All complaints', Table2]]
function Shell() {
  const { q, setQ, loc, setLoc, clusters, reset } = useDemo()
  const here = useLocation().pathname, [side, setSide] = useState(false), [bell, setBell] = useState(false), [panel, setPanel] = useState(null)
  const alerts = clusters.filter((c) => c.priority === 'High')
  return (
    <div className="dash min-h-screen bg-mist text-slate-700">
      {side && <button className="fixed inset-0 z-30 bg-navy/45 lg:hidden" onClick={() => setSide(false)} aria-label="Close navigation" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[17rem] flex-col overflow-y-auto border-r border-white/10 bg-navy p-5 text-slate-200 shadow-xl shadow-navy/15 transition-transform duration-300 lg:translate-x-0 ${side ? '' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between"><Link to="/" onClick={() => setSide(false)}><Logo light /></Link><button className="grid h-9 w-9 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden" onClick={() => setSide(false)} aria-label="Close navigation"><X size={18} /></button></div>
        <p className="mb-8 mt-1.5 pl-11 text-[10px] font-medium tracking-[.08em] text-slate-400">CIVIC INTELLIGENCE PLATFORM</p>
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</p>
        <nav className="flex-1 space-y-1" aria-label="Dashboard">
          {nav.map(([to, t, I, end, also]) => <NavLink key={to} to={to} end={end} onClick={() => setSide(false)} className={({ isActive }) => {
            const active = isActive || (also && here.startsWith(also))
            return `group relative flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold tracking-[.01em] transition-colors before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r-full ${active ? 'bg-teal/20 text-white shadow-sm ring-1 ring-teal/30 before:bg-teal-light' : 'text-slate-300 before:bg-transparent hover:bg-white/[.07] hover:text-white'}`
          }}><I size={18} className="shrink-0 opacity-90" />{t}</NavLink>)}
        </nav>
        <div className="mt-8 space-y-3 border-t border-white/10 pt-5 text-sm">
          <p className="flex items-center gap-2 rounded-lg border border-amber/25 bg-amber/10 px-3 py-2.5 text-[10px] font-bold tracking-[.08em] text-amber-200"><span className="h-1.5 w-1.5 rounded-full bg-amber" />DEMO · SAMPLE DATA</p>
          <div className="flex items-center gap-3 rounded-xl border border-white/[.08] bg-white/[.05] p-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-bold text-white">DO</div><p><span className="text-xs font-semibold text-white">Demo Officer</span><br /><span className="text-[10px] leading-tight text-slate-400">Sample workspace role</span></p></div>
          <button onClick={() => setPanel('settings')} className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"><Settings size={15} />Settings</button>
          <button onClick={() => setPanel('help')} className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"><HelpCircle size={15} />Help & Information</button>
        </div>
      </aside>
      <div className="lg:pl-[17rem]">
        <header className="sticky top-0 z-20 border-b border-line bg-white shadow-sm">
          <div className="grid min-h-[68px] grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 px-3 py-3 sm:flex sm:gap-4 sm:px-6 lg:px-8">
            <button className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-600 transition hover:bg-mist hover:text-navy lg:hidden" onClick={() => setSide(!side)} aria-label="Toggle sidebar" aria-expanded={side}><Menu size={21} /></button>
            <label className="relative min-w-0 sm:max-w-xl sm:flex-1"><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by area or problem, e.g. drain, Kolar" aria-label="Search" className="w-full rounded-xl border border-line bg-mist py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-teal focus:bg-white" /></label>
            <label className="relative col-span-2 col-start-2 w-full min-w-0 sm:col-auto sm:w-44">
              <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <select value={loc} onChange={(e) => setLoc(e.target.value)} aria-label="Location" className="w-full appearance-none border border-line bg-white py-2.5 pl-9 pr-8 text-xs font-medium text-slate-600 sm:text-sm">{['Bhopal (all)', ...new Set(clusters.map((c) => c.locality))].map((l) => <option key={l}>{l}</option>)}</select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <div className="relative col-start-3 row-start-1 sm:col-auto sm:row-auto"><button onClick={() => setBell(!bell)} aria-label="Notifications" aria-expanded={bell} className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-600 transition hover:bg-mist hover:text-navy"><Bell size={19} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-risk ring-2 ring-white" /></button>
              {bell && <div className="absolute right-0 mt-2 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl"><p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-500">Demo alerts</p>{alerts.map((a) => <Link key={a.id} to={`/dashboard/root-cause?c=${a.id}`} onClick={() => setBell(false)} className="block rounded-xl p-2.5 text-sm hover:bg-slate-50">{a.title}, {a.locality}<span className="mt-1 block text-xs text-slate-500">High priority · open to decide next step</span></Link>)}</div>}</div>
            <span className="hidden rounded-lg bg-mist px-3 py-2 text-xs font-semibold text-navy md:block">Demo Officer</span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-9 lg:py-9"><Outlet /></main>
      </div>
      {panel === 'help' && <Modal title="Help & Information" onClose={() => setPanel(null)}><div className="space-y-3 text-sm"><p><b>How to use this dashboard</b></p><ol className="list-decimal space-y-1 pl-5"><li><b>Start here</b> lists problem groups, most urgent first. Each group is many similar complaints.</li><li>Read the <b>Your next step</b> box on a group. Press its button.</li><li>Assign the step to a team under <b>Next steps</b>.</li><li>Later, open <b>Follow-up</b> to see if complaints stopped coming.</li></ol><p className="text-slate-500">CIVIQ is a hackathon prototype. All records are synthetic, causes are possibilities to verify, and steps are simulated. Nothing is sent to any government department.</p></div></Modal>}
      {panel === 'settings' && <Modal title="Settings" onClose={() => setPanel(null)}><p className="mb-4">Demo controls.</p><Btn onClick={() => { reset(); setPanel(null) }}>Reset demo actions</Btn></Modal>}
    </div>
  )
}
export default function DashboardLayout() { return <DemoProvider><Shell /></DemoProvider> }
