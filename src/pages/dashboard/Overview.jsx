import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FileText, Repeat, MapPin, ShieldAlert, ArrowRight } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { trend, rca, TODAY } from '../../data/demo.js'
import { Stat, Card, H3, Badge, Btn, Note } from '../../components/dashboard/kit.jsx'
import ClusterBrowser from '../../components/dashboard/ClusterBrowser.jsx'
import { R } from '../../components/Reveal.jsx'
import ActionModal from '../../components/dashboard/ActionModal.jsx'
const col = { High: '#C84B4B', Medium: '#D99532', Low: '#1B7180' }
export default function Overview() {
  const { clusters, complaints, actions, interventions } = useDemo(), nav = useNavigate()
  const [p, setP] = useState(6), [act, setAct] = useState(null)
  const f = clusters.find((c) => c.id === 'C-101'), r = rca['C-101'], feat = complaints.filter((c) => c.clusterId === 'C-101')
  const ins = ['Water', 'Roads', 'Waste'].map((k) => clusters.find((c) => c.category === k))
  const iTitle = { Water: 'Water Supply Issues', Roads: 'Road Damage', Waste: 'Solid Waste Overflow' }
  const hr = new Date().getHours(), hi = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening'
  const rank = { High: 0, Medium: 1, Low: 2 }, queue = [...clusters].sort((a, b) => rank[a.priority] - rank[b.priority] || b.count - a.count).slice(0, 5)
  const hi_n = clusters.filter((c) => c.priority === 'High'), recur = clusters.filter((c) => c.recurrence >= 50).length
  const rec = clusters.filter((c) => c.recurrence != null).map((c) => ({ n: c.locality, v: c.recurrence, p: c.priority }))
  const sp = trend.map((t) => t[1] ?? t.v), mx = Math.max(...sp), mn = Math.min(...sp)
  const tdata = trend.map((t) => (Array.isArray(t) ? { m: t[0], v: t[1] } : t))
  const ax = { tickLine: false, axisLine: false, tick: { fontSize: 12, fill: '#94a3b8' } }
  return (
    <div className="space-y-10">
      <R as="section" className="relative overflow-hidden rounded-3xl bg-navy p-6 text-white md:p-9">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal/30 blur-[90px]" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-amber">{hi}, Demo Officer · {TODAY}</p>
            <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight md:text-5xl">Every complaint tells a story. <span className="font-serif-i text-amber">Here’s the pattern.</span></h1>
            <p className="mt-3 max-w-xl text-slate-300">{clusters.length} clusters in the sample; {hi_n.length} are high priority and need human verification before any conclusion.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/dashboard/issues" className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-2.5 font-semibold text-navy transition hover:bg-white">Explore intelligence <ArrowRight size={16} /></Link>
            <Link to="/dashboard/root-cause?c=C-101" className="rounded-full border border-white/30 px-6 py-2.5 font-semibold transition hover:bg-white/10">Open top analysis</Link>
          </div>
        </div>
      </R>
      <section><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <R d={0}><Card className="h-full"><div className="flex items-center justify-between text-slate-500"><span className="text-sm font-medium">Total grievances</span><FileText size={18} className="text-teal" /></div>
          <p className="mt-2 font-display text-4xl font-extrabold text-navy">{complaints.length}</p>
          <svg viewBox="0 0 120 32" preserveAspectRatio="none" className="mt-3 h-8 w-full" aria-hidden="true"><polyline fill="none" stroke="#1B7180" strokeWidth="2" strokeLinejoin="round" points={sp.map((v, i) => `${(i / (sp.length - 1)) * 120},${30 - ((v - mn) / (mx - mn || 1)) * 26}`).join(' ')} /></svg>
          <p className="mt-1 text-xs text-slate-500">Sample records · monthly volume trend</p></Card></R>
        <R d={80}><Card className="h-full"><div className="flex items-center justify-between text-slate-500"><span className="text-sm font-medium">Recurring issues</span><Repeat size={18} className="text-amber" /></div>
          <p className="mt-2 font-display text-4xl font-extrabold text-navy">{recur}<span className="text-lg font-semibold text-slate-400"> / {clusters.length}</span></p>
          <div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-amber" style={{ width: (recur / clusters.length) * 100 + '%' }} /></div>
          <p className="mt-2 text-xs text-slate-500">Clusters with repeat-after-closure</p></Card></R>
        <R d={160}><Card className="h-full"><div className="flex items-center justify-between text-slate-500"><span className="text-sm font-medium">Civic hotspots</span><MapPin size={18} className="text-teal" /></div>
          <p className="mt-2 font-display text-4xl font-extrabold text-navy">{clusters.length}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{clusters.slice(0, 3).map((c) => <span key={c.id} className="rounded-full bg-mist px-2.5 py-1 text-xs text-slate-600">{c.locality}</span>)}</div>
          <p className="mt-2 text-xs text-slate-500">Localities with an active cluster</p></Card></R>
        <R d={240}><Card className="h-full"><div className="flex items-center justify-between text-slate-500"><span className="text-sm font-medium">High-priority alerts</span><ShieldAlert size={18} className="text-risk" /></div>
          <p className="mt-2 font-display text-4xl font-extrabold text-navy">{hi_n.length}</p>
          <ul className="mt-3 space-y-1 text-xs text-slate-600">{hi_n.slice(0, 3).map((c) => <li key={c.id} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-risk" />{c.title}</li>)}</ul></Card></R></div>
        <p className="mt-3 text-xs text-slate-500">DEMO / SYNTHETIC DATA. Not actual Bhopal government statistics.</p></section>
      <section className="grid gap-6 xl:grid-cols-3">
        <R className="xl:col-span-2"><Card className="h-full"><H3 right={<div className="flex gap-1">{[3, 6, 12].map((n) => <Btn key={n} ghost={p !== n} onClick={() => setP(n)} className="!px-3 !py-1">{n}M</Btn>)}</div>}>Complaint trends</H3>
          <div className="h-72 xl:h-[26rem]"><ResponsiveContainer><AreaChart data={tdata.slice(-p)} margin={{ left: -20, right: 8 }}><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B7180" stopOpacity=".35" /><stop offset="1" stopColor="#1B7180" stopOpacity="0" /></linearGradient></defs><CartesianGrid vertical={false} stroke="#e8e4d9" /><XAxis dataKey="m" {...ax} /><YAxis {...ax} /><Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(10,22,34,.12)' }} /><Area dataKey="v" name="Complaints" stroke="#1B7180" strokeWidth={2.5} fill="url(#tg)" /></AreaChart></ResponsiveContainer></div>
          <p className="mt-2 text-xs text-slate-500">Synthetic monthly volume.</p></Card></R>
        <R d={100}><Card className="h-full"><H3>Needs attention</H3>
          <ul className="space-y-1">{queue.map((c) => <li key={c.id}><Link to={`/dashboard/root-cause?c=${c.id}`} className="block rounded-xl p-3 transition hover:bg-mist">
            <div className="flex items-start justify-between gap-2"><p className="text-sm font-semibold text-navy">{c.title}</p><Badge>{c.priority}</Badge></div>
            <p className="text-xs text-slate-500">{c.locality}, {c.area} · {c.count} complaints</p>
            <div className="mt-2 h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: (c.recurrence ?? 0) + '%', background: col[c.priority] }} /></div>
            <p className="mt-1 text-[11px] text-slate-500">{c.recurrence == null ? 'No closures yet' : c.recurrence + '% returned after closure'}</p></Link></li>)}</ul></Card></R>
      </section>
      <section className="grid gap-6 xl:grid-cols-2">
        <R><Card className="h-full"><H3>Issue hotspots</H3>
          <svg viewBox="0 0 400 230" className="w-full rounded-2xl bg-navy" role="img" aria-label="Illustrative demo map of hotspots">
            <g stroke="#fff" strokeOpacity=".07">{[...Array(7)].map((_, i) => <path key={'h' + i} d={`M0 ${25 + i * 32}H400`} />)}{[...Array(12)].map((_, i) => <path key={'v' + i} d={`M${20 + i * 34} 0V230`} />)}</g>
            <path d="M0 160C90 130 150 200 240 160S350 120 400 140" fill="none" stroke="#2A9DB0" strokeOpacity=".25" strokeWidth="10" />
            {clusters.map((c) => <g key={c.id} className="cursor-pointer" onClick={() => nav(`/dashboard/root-cause?c=${c.id}`)} onKeyDown={(e) => e.key === 'Enter' && nav(`/dashboard/root-cause?c=${c.id}`)} tabIndex={0} role="button" aria-label={`${c.locality}, ${c.count} complaints, ${c.priority} risk`}>
              <circle cx={c.pos[0]} cy={c.pos[1]} r={9 + c.count * 1.5} fill={col[c.priority]} fillOpacity=".28" stroke={col[c.priority]} strokeWidth="2" />
              <text x={c.pos[0]} y={c.pos[1] + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{c.count}</text>
              <text x={c.pos[0]} y={c.pos[1] + 30 + c.count} textAnchor="middle" fontSize="9" fill="#cbd5e1">{c.locality}</text></g>)}
          </svg>
          <p className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">{Object.entries(col).map(([k, v]) => <span key={k} className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: v }} />{k}</span>)}<span>Illustrative map. Positions are not real coordinates.</span></p></Card></R>
        <R d={100}><Card className="h-full"><H3>Repeat-after-closure by locality</H3>
          <div className="h-64"><ResponsiveContainer><BarChart data={rec} layout="vertical" margin={{ left: 10, right: 16 }}><CartesianGrid horizontal={false} stroke="#e8e4d9" /><XAxis type="number" domain={[0, 100]} unit="%" {...ax} /><YAxis type="category" dataKey="n" width={92} {...ax} /><Tooltip formatter={(v) => v + '%'} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 8px 24px rgba(10,22,34,.12)' }} /><Bar dataKey="v" name="Returned" radius={[0, 8, 8, 0]}>{rec.map((r) => <Cell key={r.n} fill={col[r.p]} />)}</Bar></BarChart></ResponsiveContainer></div>
          <p className="mt-2 text-xs text-slate-500">Share of closed complaints followed by a similar one within 30 days. Localities with no closures are omitted.</p></Card></R>
      </section>
      <R as="section"><H3>CIVIQ intelligence insights</H3><p className="mb-3 text-slate-600">Based on the latest demo data, CIVIQ has identified recurring patterns that may need further investigation. None are officially verified.</p>
        <div className="grid gap-4 md:grid-cols-3">{ins.map((c) => <Card key={c.id}><div className="flex justify-between"><p className="font-semibold text-navy">{iTitle[c.category]}</p><Badge>{c.priority}</Badge></div><p className="mt-1 text-sm text-slate-500">{c.locality}, {c.area}</p><p className="mt-2 text-sm">{c.count} complaints · {c.recurrence == null ? 'no closures yet' : `${c.recurrence}% repeat after closure`}</p><Btn ghost className="mt-3" onClick={() => nav(`/dashboard/root-cause?c=${c.id}`)}>View Analysis</Btn></Card>)}</div></R>
      <R as="section"><H3>Top issue clusters</H3><ClusterBrowser limit={4} /></R>
      <R as="section"><H3 right={<Btn onClick={() => nav('/dashboard/root-cause?c=C-101')}>Open full analysis</Btn>}>Root cause analysis preview</H3>
        <Card><p className="font-semibold text-navy">{f.title}, {f.locality}</p><p className="text-sm text-slate-600">{r.summary} {f.count} related complaints. Previous closures: {feat.filter((c) => c.status === 'Resolved').length}.</p>
          <div className="my-3 flex flex-wrap gap-1">{feat.map((c) => <span key={c.id} title={`${c.date} ${c.status}`} className={`h-3 w-3 rounded-full ${c.status === 'Open' ? 'bg-risk' : 'bg-teal'}`} />)}<span className="ml-2 text-xs text-slate-500">Timeline (red = open)</span></div>
          <p className="text-sm font-medium">Illustrative hypotheses (not confirmed findings):</p><ul className="list-disc pl-5 text-sm">{r.hyp.map(([h, s]) => <li key={h}>{h} <i>({s} evidence)</i></li>)}</ul>
          <p className="mt-2 text-sm"><b>Verify:</b> {r.steps.join('; ')}.</p></Card></R>
      <R as="section"><H3 right={<Link to="/dashboard/actions" className="text-sm font-semibold text-teal">All actions</Link>}>Action centre preview</H3>
        <div className="space-y-3">{actions.slice(0, 3).map((a) => <Card key={a.id} className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-medium text-navy">{a.title}</p><p className="text-sm text-slate-500">{a.dept} · {a.reason}</p></div><div className="flex items-center gap-3"><Badge>{a.status}</Badge><Btn onClick={() => setAct(a.id)}>Take Action</Btn></div></Card>)}</div></R>
      <R as="section"><H3 right={<Link to="/dashboard/interventions" className="text-sm font-semibold text-teal">Tracker</Link>}>Intervention tracker preview</H3>
        <p className="mb-3 text-sm text-slate-500">Issue Detected → Action Taken → Follow-up → Recurrence Monitoring</p>
        <div className="grid gap-4 md:grid-cols-3">{interventions.map((i) => <Card key={i.id}><p className="font-medium text-navy">{i.cluster.title}</p><p className="text-sm text-slate-500">{i.cluster.locality} · {i.date}</p><p className="mt-2 text-sm">Before {i.before} → after {i.after} complaints</p><div className="mt-2 flex gap-2"><Badge>{i.status}</Badge><Badge>{i.outcome}</Badge></div>{i.outcome === 'Reduced' && <p className="mt-2 text-xs text-slate-600">Similar complaints appear to have reduced after the recorded intervention.</p>}</Card>)}</div>
        <div className="mt-3"><Note>Observational demo data. It does not show that the intervention caused the change.</Note></div></R>
      <R as="section" className="rounded-xl bg-navy p-6 text-white"><h3 className="text-lg font-semibold">About CIVIQ</h3><p className="mt-2 max-w-3xl text-slate-300">An AI-powered platform designed to transform public grievances into actionable intelligence and support preventive public service delivery. Vision: civic issues that are not only resolved, but understood and prevented.</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold text-amber"><Link to="/dashboard/issues">Issue Intelligence</Link><Link to="/dashboard/root-cause">Root Cause</Link><Link to="/dashboard/actions">Actions</Link><Link to="/dashboard/data">Data</Link></div></R>
      {act && <ActionModal id={act} onClose={() => setAct(null)} />}
    </div>
  )
}
