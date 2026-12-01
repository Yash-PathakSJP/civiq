import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { Card, Badge } from '../../components/dashboard/kit.jsx'
import NextStep from '../../components/dashboard/NextStep.jsx'
import ActionModal from '../../components/dashboard/ActionModal.jsx'
import ComplaintMapPanel from '../../components/dashboard/ComplaintMapPanel.jsx'

const rank = { High: 0, Medium: 1, Low: 2 }
const how = [['1', 'Pick a problem group', 'Similar complaints are already grouped for you.'], ['2', 'Read why it keeps happening', 'See the complaints and the likely causes.'], ['3', 'Assign the next step', 'Send it to a team with one click.'], ['4', 'Check the result', 'See whether complaints stopped coming.']]

export default function Overview() {
  const { clusters, complaints, visK, stepFor } = useDemo(), [act, setAct] = useState(null)
  const open = complaints.filter((c) => c.status === 'Open').length
  const todo = (c) => (stepFor(c.id).kind === 'review' ? 1 : 0)
  const list = visK(clusters).slice().sort((a, b) => todo(a) - todo(b) || rank[a.priority] - rank[b.priority] || b.count - a.count)
  const waiting = clusters.filter((c) => stepFor(c.id).kind === 'assign').length
  return (
    <div className="space-y-8">
      <header className="relative isolate overflow-hidden rounded-card border border-navy bg-navy px-5 py-6 text-white shadow-card sm:px-7 sm:py-8">
        <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-amber" />
        <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-amber">Your CIVIQ workspace</p>
        <h1 className="max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl">What needs your attention today?</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">CIVIQ grouped <b>{complaints.length} complaints</b> into <b>{clusters.length} problem groups</b>. <b>{waiting}</b> {waiting === 1 ? 'group is' : 'groups are'} waiting for you to assign a next step. Start with number 1 below.</p>
      </header>

      <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="How to use this dashboard">
        {how.map(([n, t, d]) => <li key={n} className="flex gap-3 rounded-card border border-slate-200 bg-white p-4 shadow-sm"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-teal-tint text-sm font-extrabold text-teal">{n}</span><span><b className="block text-sm text-navy">{t}</b><span className="mt-1 block text-xs leading-relaxed text-slate-500">{d}</span></span></li>)}
      </ol>

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <section aria-label="Problem groups in priority order">
          <h2 className="mb-4 text-lg font-bold tracking-tight text-navy">Problem groups, most urgent first</h2>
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
            <h2 className="mb-2 text-lg font-semibold text-navy">At a glance</h2>
            <dl className="divide-y divide-line text-sm">
              <div className="flex justify-between gap-3 py-2"><dt>Complaints still open</dt><dd className="font-bold text-navy">{open}</dd></div>
              <div className="flex justify-between gap-3 py-2"><dt>Groups waiting for a next step</dt><dd className="font-bold text-navy">{waiting}</dd></div>
              <div className="flex justify-between gap-3 py-2"><dt>Groups that keep coming back</dt><dd className="font-bold text-navy">{clusters.filter((c) => c.recurrence >= 50).length}</dd></div>
            </dl>
          </Card>
          <p className="text-xs text-slate-500">Demo data. Root causes are possible explanations to check, not confirmed findings. Steps are simulated and are not sent to any department.</p>
        </aside>
      </div>
      {act && <ActionModal id={act} onClose={() => setAct(null)} />}
    </div>
  )
}
