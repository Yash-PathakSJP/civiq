import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { PageHead, Table, Badge, Sel } from '../../components/dashboard/kit.jsx'

const rank = { High: 0, Medium: 1, Low: 2 }
export default function IssueIntelligence() {
  const { clusters, visK, stepFor } = useDemo(), nav = useNavigate()
  const [cat, setCat] = useState('All'), [loc, setLoc] = useState('All'), [show, setShow] = useState('All groups')
  const u = (k) => ['All', ...new Set(clusters.map((c) => c[k]))]
  const rows = visK(clusters).filter((c) => (cat === 'All' || c.category === cat) && (loc === 'All' || c.locality === loc)
    && (show === 'All groups' || (show === 'Waiting for a next step' ? stepFor(c.id).kind === 'assign' : c.recurrence >= 50)))
    .sort((a, b) => rank[a.priority] - rank[b.priority] || b.count - a.count)
  const open = (c) => nav(`/dashboard/root-cause?c=${c.id}`)
  return (
    <div className="space-y-6">
      <PageHead title="Problem groups" desc="Similar complaints are grouped together here, so you see one problem instead of many separate tickets. Open a group to see its complaints and decide what to do." />
      <section className="rounded-card border border-line bg-white p-4 shadow-card sm:p-5" aria-label="Filter problem groups">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div><h2 className="text-sm font-bold text-navy">Refine problem groups</h2><p className="mt-0.5 text-xs text-slate-500">Filter by issue type, area or follow-up status.</p></div>
          <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-navy-light">{rows.length} groups</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3"><Sel label="Type of problem" value={cat} onChange={setCat} options={u('category')} /><Sel label="Area" value={loc} onChange={setLoc} options={u('locality')} /><Sel label="Show" value={show} onChange={setShow} options={['All groups', 'Waiting for a next step', 'Keeps coming back']} /></div>
      </section>
      <Table variant="problem-groups" rows={rows} onRow={open} rowActionText="Open" rowActionLabel="Open problem group" cols={[
        ['Problem group', (c) => <><p className="font-medium text-navy">{c.title}</p><p className="text-xs text-slate-500">{c.category}</p></>, (c) => c.title],
        ['Where', (c) => <>{c.locality}<p className="text-xs text-slate-500">{c.area}</p></>, (c) => c.locality],
        ['Complaints', (c) => <><b>{c.count}</b> total<p className="text-xs text-slate-500">{c.openCount} still open</p></>, (c) => c.count],
        ['Keeps coming back?', (c) => (c.recurrence == null ? <span className="text-slate-400">Not enough data</span> : c.recurrence >= 50 ? <Badge>Recurring</Badge> : <span className="text-slate-500">No</span>), (c) => c.recurrence],
        ['Priority', (c) => <Badge>{c.priority}</Badge>, (c) => rank[c.priority]],
        ['What to do next', (c) => <span className="text-slate-700">{stepFor(c.id).text}</span>, (c) => stepFor(c.id).text],
      ]} />
    </div>
  )
}
