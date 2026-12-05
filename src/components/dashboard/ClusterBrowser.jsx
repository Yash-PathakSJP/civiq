import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { Table, Badge, Sel, Btn } from './kit.jsx'
const rank = { High: 0, Medium: 1, Low: 2 }
export default function ClusterBrowser({ limit, full, onSelect }) {
  const { visK, clusters } = useDemo(), nav = useNavigate()
  const [cat, setCat] = useState('All'), [pri, setPri] = useState('All'), [loc, setLoc] = useState('All'), [rec, setRec] = useState('All')
  const u = (k) => ['All', ...new Set(clusters.map((c) => c[k]))]
  const rows = visK(clusters).filter((c) => (cat === 'All' || c.category === cat) && (pri === 'All' || c.priority === pri) && (loc === 'All' || c.locality === loc) && (rec === 'All' || (rec === 'Recurring') === (c.recurrence >= 50)))
    .sort((a, b) => rank[a.priority] - rank[b.priority] || b.count - a.count).slice(0, limit)
  const go = onSelect || ((c) => nav(`/dashboard/root-cause?c=${c.id}`))
  const cols = [['Issue', (c) => <><p className="font-medium text-navy">{c.title}</p><p className="text-xs text-slate-500">{c.id} · {c.area}</p></>], ['Locality', (c) => c.locality], ['Complaints', (c) => c.count], ['Recurrence', (c) => (c.recurrence == null ? '—' : c.recurrence + '%')], ['Priority', (c) => <Badge>{c.priority}</Badge>], ['Last reported', (c) => c.last],
    ...(full ? [['First reported', (c) => c.first], ['Evidence', (c) => <Badge>{c.verification}</Badge>]] : []), ['Action', (c) => <Btn ghost onClick={(e) => { e.stopPropagation(); go(c) }}>{onSelect ? 'Inspect' : 'Analyse'}</Btn>]]
  return (
    <div>
      <div className="mb-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Sel label="Category" value={cat} onChange={setCat} options={u('category')} /><Sel label="Locality" value={loc} onChange={setLoc} options={u('locality')} /><Sel label="Priority" value={pri} onChange={setPri} options={['All', 'High', 'Medium', 'Low']} /><Sel label="Recurrence" value={rec} onChange={setRec} options={['All', 'Recurring', 'Not recurring']} /></div>
      <Table cols={cols} rows={rows} onRow={go} />
    </div>
  )
}
