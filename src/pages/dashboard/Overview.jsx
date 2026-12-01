import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, MapPin, Repeat2, Workflow } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { Card, Badge, Stat } from '../../components/dashboard/kit.jsx'
import NextStep from '../../components/dashboard/NextStep.jsx'
import ActionModal from '../../components/dashboard/ActionModal.jsx'
import ComplaintMapPanel from '../../components/dashboard/ComplaintMapPanel.jsx'

const rank = { High: 0, Medium: 1, Low: 2 }
const how = [['1', 'Pick a problem group', 'Similar complaints are already grouped for you.'], ['2', 'Read why it keeps happening', 'See the complaints and the likely causes.'], ['3', 'Assign the next step', 'Send it to a team with one click.'], ['4', 'Check the result', 'See whether complaints stopped coming.']]

export default function Overview() {
  const { clusters, complaints, visK, visC, stepFor } = useDemo(), [act, setAct] = useState(null)
  const visibleClusters = visK(clusters)
  const visibleComplaints = visC(complaints)
  const open = visibleComplaints.filter((c) => c.status === 'Open').length
  const todo = (c) => (stepFor(c.id).kind === 'review' ? 1 : 0)
  const list = visibleClusters.slice().sort((a, b) => todo(a) - todo(b) || rank[a.priority] - rank[b.priority] || b.count - a.count)
  const waiting = visibleClusters.filter((c) => stepFor(c.id).kind === 'assign').length
  const recurring = visibleClusters.filter((c) => c.recurrence >= 50).length
  return (
    <div className="space-y-8">
      <header className="relative overflow-hidden rounded-card border border-line bg-white px-5 py-6 shadow-card sm:px-8 sm:py-8">
        <div className="absolute inset-y-0 left-0 w-1 bg-teal" />
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[.18em] text-teal">CIVIQ · Bhopal workspace</p>
            <h1 className="dash-page-title max-w-3xl text-2xl font-bold text-navy sm:text-3xl">What needs your attention today?</h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-secondary">Repeated complaints reveal problems that need a lasting response. Start with the groups that keep coming back.</p>
          </div>
          <span className="rounded-full border border-line bg-mist px-3 py-1.5 text-[11px] font-semibold text-secondary">Sample data · Demo workspace</span>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Civic intelligence summary">
        <Stat icon={Workflow} label="Complaints grouped" value={visibleComplaints.length} note={`${visibleClusters.length} matching problem groups`} />
        <Stat icon={AlertCircle} label="Still open" value={open} note="Across matching complaint records" tone="risk" />
        <Stat icon={Repeat2} label="Recurring groups" value={recurring} note="At least half show recurrence" tone="amber" />
        <Stat icon={MapPin} label="Awaiting next step" value={waiting} note="Groups needing an assignment" />
      </section>

      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="How to use this dashboard">
        {how.map(([n, t, d]) => <li key={n} className="flex gap-3 rounded-card border border-line bg-white/75 p-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-teal-tint text-sm font-extrabold text-teal">{n}</span><span><b className="block text-sm text-navy">{t}</b><span className="mt-1 block text-xs leading-relaxed text-slate-500">{d}</span></span></li>)}
      </ol>

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <section aria-label="Problem groups in priority order">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div><p className="mb-1 text-[10px] font-bold uppercase tracking-[.16em] text-teal">Prioritised intelligence</p><h2 className="text-xl font-bold tracking-tight text-navy">Problem groups</h2></div>
            <span className="text-xs text-secondary">Most urgent first · {list.length} shown</span>
          </div>
          <div className="space-y-4">
            {list.length === 0 && <p className="rounded-lg bg-mist p-6 text-center text-slate-500">No problem groups match your search.</p>}
            {list.map((c, i) => (
              <Card key={c.id} className="dashboard-issue-card space-y-3">
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-tint text-sm font-bold text-teal">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><h3 className="text-lg font-bold tracking-tight text-navy">{c.title}</h3><Badge>{c.priority}</Badge></div>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-secondary"><MapPin size={14} className="shrink-0 text-teal" />{c.locality}, {c.area}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-baseline gap-1.5 rounded-lg bg-mist px-2.5 py-1.5 text-xs text-secondary"><b className="text-sm text-navy">{c.count}</b> similar complaints</span>
                  <span className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${c.openCount ? 'bg-risk-tint text-risk-dark' : 'bg-teal-tint text-teal-dark'}`}>{c.openCount} still open</span>
                  {c.openCount > 0 && c.recurrence >= 50 && <span className="rounded-lg bg-amber-tint px-2.5 py-1.5 text-xs font-semibold text-amber-dark">Recurring concern</span>}
                </div>
                <p className="text-sm leading-relaxed text-secondary">{c.why}</p>
                <NextStep clusterId={c.id} onAct={setAct} />
                <Link to={`/dashboard/root-cause?c=${c.id}`} className="inline-block text-sm font-semibold text-teal hover:underline">See all {c.count} complaints and why this keeps happening →</Link>
              </Card>
            ))}
          </div>
        </section>

        <aside className="space-y-4 xl:sticky xl:top-28 xl:self-start">
          <ComplaintMapPanel />
          <Card>
            <h2 className="mb-2 text-lg font-semibold text-navy">How CIVIQ helps</h2>
            <dl className="divide-y divide-line text-sm">
              <div className="py-2"><dt className="font-semibold text-navy">See the pattern</dt><dd className="mt-0.5 text-xs leading-relaxed">Similar reports are grouped so repeat problems become visible.</dd></div>
              <div className="py-2"><dt className="font-semibold text-navy">Understand possible causes</dt><dd className="mt-0.5 text-xs leading-relaxed">Evidence and hypotheses help direct follow-up, not replace verification.</dd></div>
              <div className="py-2"><dt className="font-semibold text-navy">Track what happens next</dt><dd className="mt-0.5 text-xs leading-relaxed">Compare complaint volume after an action and monitor recurrence.</dd></div>
            </dl>
          </Card>
          <p className="text-xs text-slate-500">Demo data. Root causes are possible explanations to check, not confirmed findings. Steps are simulated and are not sent to any department.</p>
        </aside>
      </div>
      {act && <ActionModal id={act} onClose={() => setAct(null)} />}
    </div>
  )
}
