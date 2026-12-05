import { useEffect, useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Network, Microscope, ListChecks, LineChart, Table2, Bell, Search, Menu, Settings, HelpCircle } from 'lucide-react'
import { DemoProvider, useDemo } from '../../context/DemoDataContext.jsx'
import { Modal, Btn, Brand } from './kit.jsx'
const nav = [['/dashboard', 'Overview', LayoutDashboard, true], ['/dashboard/issues', 'Issue Intelligence', Network], ['/dashboard/root-cause', 'Root Cause Analysis', Microscope], ['/dashboard/actions', 'Action Centre', ListChecks], ['/dashboard/interventions', 'Intervention Tracker', LineChart], ['/dashboard/data', 'Data Explorer', Table2]]
function Shell() {
  const { q, setQ, loc, setLoc, clusters, reset } = useDemo()
  const [side, setSide] = useState(false), [bell, setBell] = useState(false), [panel, setPanel] = useState(null)
  const { pathname } = useLocation()
  useEffect(() => setSide(false), [pathname])
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') { setSide(false); setBell(false) } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  useEffect(() => { document.body.style.overflow = side ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [side])
  const alerts = clusters.filter((c) => c.priority === 'High')
  return (
    <div className="dash min-h-screen bg-mist text-slate-700">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy p-5 text-slate-200 transition-transform duration-300 lg:translate-x-0 ${side ? '' : '-translate-x-full'}`}>
        <Link to="/"><Brand /></Link><p className="mb-8 mt-1 text-xs tracking-wide text-slate-400">Civic Intelligence Platform</p>
        <nav className="flex-1 space-y-1" aria-label="Dashboard">
          {nav.map(([to, t, I, end]) => <NavLink key={to} to={to} end={end} onClick={() => setSide(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium transition ${isActive ? 'border-amber bg-white/10 text-white' : 'border-transparent text-slate-300 hover:bg-white/5'}`}><I size={18} />{t}</NavLink>)}
        </nav>
        <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
          <p className="rounded-lg bg-amber/15 px-3 py-2 text-xs font-semibold text-amber">Demo Mode · Sample Data</p>
          <p className="px-1"><span className="font-semibold text-white">Demo Officer</span><br /><span className="text-xs text-slate-400">Government of MP (demo role, no official affiliation)</span></p>
          <button onClick={() => setPanel('settings')} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"><Settings size={16} />Settings</button>
          <button onClick={() => setPanel('help')} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-white/10"><HelpCircle size={16} />Help & Information</button>
        </div>
      </aside>
      {side && <div className="fixed inset-0 z-30 bg-navy/60 backdrop-blur-sm lg:hidden" onClick={() => setSide(false)} />}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-black/5 bg-mist/85 backdrop-blur-md">
          <p className="bg-navy px-4 py-1 text-center text-[11px] font-semibold tracking-widest text-amber">DEMO ENVIRONMENT — SYNTHETIC DATA</p>
          <div className="flex items-center gap-3 px-4 py-3">
            <button className="lg:hidden" onClick={() => setSide(!side)} aria-label="Toggle sidebar"><Menu /></button>
            <label className="relative flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for locality, issue or keyword..." aria-label="Search" className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-9 pr-3 text-sm" /></label>
            <select value={loc} onChange={(e) => setLoc(e.target.value)} aria-label="Location" className="max-w-[8.5rem] rounded-full border border-black/10 bg-white px-3 py-2.5 text-sm sm:max-w-none">{['Bhopal (all)', ...clusters.map((c) => c.locality)].map((l) => <option key={l}>{l}</option>)}</select>
            <div className="relative"><button onClick={() => setBell(!bell)} aria-label="Notifications" className="relative rounded-lg p-2 hover:bg-mist"><Bell size={20} /><span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-risk" /></button>
              {bell && <div className="absolute right-0 mt-2 w-72 rounded-xl border bg-white p-3 shadow-lg"><p className="mb-2 text-sm font-semibold text-navy">Demo alerts</p>{alerts.map((a) => <Link key={a.id} to={`/dashboard/root-cause?c=${a.id}`} onClick={() => setBell(false)} className="block rounded-lg p-2 text-sm hover:bg-mist">{a.title}, {a.locality}<span className="block text-xs text-slate-500">High priority · needs verification</span></Link>)}</div>}</div>
            <span className="hidden rounded-full bg-navy px-3 py-1.5 text-sm font-medium text-white md:block">Demo Officer</span>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-4 md:p-8"><div key={pathname} className="fadein"><Outlet /></div></main>
      </div>
      {panel === 'help' && <Modal title="Help & Information" onClose={() => setPanel(null)}><p>CIVIQ is a hackathon prototype. All records, counts and maps are synthetic. AI output is illustrative, root causes are hypotheses, and actions are simulated. Nothing is sent to any government department.</p></Modal>}
      {panel === 'settings' && <Modal title="Settings" onClose={() => setPanel(null)}><p className="mb-4">Demo controls.</p><Btn onClick={() => { reset(); setPanel(null) }}>Reset demo actions</Btn></Modal>}
    </div>
  )
}
export default function DashboardLayout() { return <DemoProvider><Shell /></DemoProvider> }
