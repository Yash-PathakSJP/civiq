import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, ClipboardList, Clock3, MapPin } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { PageHead, Card, Badge, Btn, Note } from '../../components/dashboard/kit.jsx'
import ActionModal from '../../components/dashboard/ActionModal.jsx'

const rank = { High: 0, Medium: 1, Low: 2 }
const cols = [['Pending', 'To do', 'Not started. Assign each one to a team.', 'Assign'], ['In Progress', 'In progress', 'A team is working on these.', 'Update'], ['Completed', 'Done', 'Finished. Check the result under Follow-up.', 'View']]
const icons = { Pending: ClipboardList, 'In Progress': Clock3, Completed: CheckCircle2 }
const accents = {
  Pending: 'border-amber/50 bg-amber-tint text-amber-dark',
  'In Progress': 'border-teal/40 bg-teal-tint text-teal-dark',
  Completed: 'border-line bg-mist text-secondary',
}
export default function ActionCentre() {
  const { actions, clusters } = useDemo(), [sel, setSel] = useState(null)
  const rows = actions.map((a) => ({ ...a, c: clusters.find((c) => c.id === a.clusterId) })).sort((a, b) => rank[a.c.priority] - rank[b.c.priority])
  return (
    <div className="space-y-6">
      <PageHead title="Next steps" desc="Every recommended step in one place. Start with the To do column and assign each step to a team." />
      <Note>Demo only. Nothing here is sent to a real department.</Note>
      <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cols.map(([s, t, d, b]) => { const list = rows.filter((a) => a.status === s), Icon = icons[s]; return (
          <section key={s} className="min-w-0 rounded-2xl border border-line bg-white p-3 sm:p-4" aria-label={t}>
            <header className="mb-4 border-b border-line pb-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${accents[s]}`}><Icon size={17} aria-hidden="true" /></span>
                  <h2 className="truncate text-base font-bold text-navy">{t}</h2>
                </div>
                <span className="grid h-7 min-w-7 place-items-center rounded-full bg-mist px-2 text-xs font-bold text-navy">{list.length}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-secondary">{d}</p>
            </header>
            <div className="space-y-3">
              {list.length === 0 && <p className="rounded-xl border border-dashed border-line bg-white p-4 text-center text-sm text-secondary">Nothing here yet.</p>}
              {list.map((a) => <Card key={a.id} className="space-y-3 !p-4"><div className="flex items-start justify-between gap-2"><p className="min-w-0 text-sm font-semibold leading-snug text-navy">{a.title}</p><Badge>{a.c.priority}</Badge></div>
                <p className="flex items-center gap-1.5 text-xs text-secondary"><MapPin size={13} className="shrink-0 text-teal" />{a.c.locality} · {a.c.count} complaints · {a.assignee}</p><p className="text-sm leading-relaxed text-secondary">{a.reason}</p>
                <Btn ghost={s !== 'Pending'} className="w-full sm:w-auto" onClick={() => setSel(a.id)}>{b}<ArrowUpRight size={15} /></Btn></Card>)}
            </div>
          </section>) })}
      </div>
      {sel && <ActionModal id={sel} onClose={() => setSel(null)} />}
    </div>
  )
}
