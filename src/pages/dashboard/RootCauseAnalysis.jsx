import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, MapPin, MessageSquare, Repeat2 } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { rca } from '../../data/demo.js'
import { Card, H3, Badge, Btn, Note, Stat } from '../../components/dashboard/kit.jsx'
import NextStep from '../../components/dashboard/NextStep.jsx'
import ActionModal from '../../components/dashboard/ActionModal.jsx'

export default function RootCauseAnalysis() {
  const { clusters, complaints } = useDemo()
  const [sp, setSp] = useSearchParams()
  const id = sp.get('c') ?? 'C-101'
  const c = clusters.find((x) => x.id === id)
  const selectedClusterId = c?.id ?? null
  const r = c ? rca[c.id] : null
  const cs = c ? complaints.filter((x) => x.clusterId === c.id) : []
  const [analysis, setAnalysis] = useState({ clusterId: null, status: 'idle' })
  const [act, setAct] = useState(null)
  const status = analysis.clusterId === c?.id ? analysis.status : 'idle'

  useEffect(() => {
    setAnalysis({ clusterId: selectedClusterId, status: 'idle' })
  }, [selectedClusterId])

  useEffect(() => {
    if (!selectedClusterId || analysis.clusterId !== selectedClusterId || analysis.status !== 'loading') return undefined

    const clusterId = selectedClusterId
    const timeoutId = window.setTimeout(() => {
      setAnalysis((current) => current.clusterId === clusterId && current.status === 'loading'
        ? { ...current, status: 'done' }
        : current)
    }, 1200)

    return () => window.clearTimeout(timeoutId)
  }, [analysis, selectedClusterId])

  const run = () => {
    if (c && r) setAnalysis({ clusterId: c.id, status: 'loading' })
  }

  if (!c || !r) {
    return (
      <div className="space-y-4">
        <Link to="/dashboard/issues" className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline"><ArrowLeft size={14} /> All problem groups</Link>
        <section className="rounded-card border border-line bg-white p-6 shadow-card" role="alert">
          <h1 className="text-xl font-bold text-navy">Problem group unavailable</h1>
          <p className="mt-2 text-sm leading-relaxed text-secondary">The selected group does not exist or has no analysis data. Choose a valid group from Problem groups.</p>
        </section>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link to="/dashboard/issues" className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline"><ArrowLeft size={14} /> All problem groups</Link>
      <header className="rounded-card border border-line bg-white p-5 shadow-card sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[.17em] text-teal">Root-cause intelligence · {c.id}</p>
            <div className="flex flex-wrap items-center gap-3"><h1 className="dash-page-title text-2xl font-bold text-navy md:text-3xl">{c.title}</h1><Badge>{c.priority}</Badge></div>
            <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-secondary"><MapPin size={14} className="shrink-0 text-teal" />{c.locality}, {c.area}<span className="hidden sm:inline">·</span><span>{c.first} to {c.last}</span></p>
          </div>
          <label className="w-full text-sm text-slate-600 sm:w-64"><span className="mb-1.5 block text-xs font-semibold text-navy">Switch group</span><select value={c.id} onChange={(e) => setSp({ c: e.target.value })} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-800">{clusters.map((x) => <option key={x.id} value={x.id}>{x.title}, {x.locality}</option>)}</select></label>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-3" aria-label="Problem group summary">
        <Stat icon={MessageSquare} label="Similar complaints" value={c.count} note={`${c.openCount} still open`} />
        <Stat icon={Repeat2} label="Repeat within 30 days" value={c.recurrence == null ? '—' : `${c.recurrence}%`} note={c.recurrence == null ? 'No closed complaints yet' : 'Among closed complaints'} tone="amber" />
        <Card className="p-5 sm:p-6">
          <div className="flex items-start gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-tint text-teal"><MapPin size={20} /></span><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wide text-secondary">Locality</p><p className="mt-1 break-words text-lg font-bold text-navy">{c.locality}</p><p className="mt-0.5 text-sm text-secondary">{c.area}</p></div></div>
        </Card>
      </section>

      <NextStep clusterId={c.id} onAct={setAct} />

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,.95fr)]">
        <Card>
          <div className="mb-4 border-b border-line pb-4">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[.15em] text-teal">Source evidence</p>
            <H3>The {c.count} complaints in this group</H3>
            <p className="-mt-2 text-sm leading-relaxed text-secondary">{c.recurrence == null ? 'No complaints have been closed yet.' : `${c.recurrence}% of closed complaints were followed by a similar one within 30 days.`}</p>
          </div>
          <ul className="divide-y divide-line text-sm">{cs.slice().reverse().map((x) => <li key={x.id} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-3"><span className="w-24 shrink-0 whitespace-nowrap text-xs font-medium text-secondary">{x.date}</span><span className="min-w-0 flex-1 leading-relaxed text-navy">{x.description}</span><span className="text-xs text-slate-400">{x.id}</span><Badge>{x.status}</Badge></li>)}</ul>
        </Card>

        <Card>
          <div className="mb-4 border-b border-line pb-4">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[.15em] text-teal">Investigation guide</p>
            <H3 right={<Btn ghost onClick={run} disabled={status === 'loading'}>{status === 'loading' ? 'Analysing…' : 'Why does this keep happening?'}</Btn>}>Possible causes to check</H3>
            <p className="-mt-2 text-sm leading-relaxed text-secondary">{r.summary}</p>
          </div>
          <div className="space-y-4 text-sm">
            <div className="rounded-xl border border-line bg-mist/70 p-4"><p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-navy">What the complaints show</p><ul className="list-disc space-y-1 pl-5 leading-relaxed">{r.patterns.map((p) => <li key={p}>{p}</li>)}</ul></div>
            {status === 'idle' && <p className="rounded-xl border border-dashed border-line bg-white p-4 text-slate-500">Press the button to see possible causes, what is still unknown, and what to check on site.</p>}
            {status === 'loading' && <p className="rounded-xl bg-mist p-4" role="status">Preparing demo analysis…</p>}
            {status === 'done' && <>
              <Note>Demo analysis, not from a live AI model. These are possible causes to verify, not confirmed findings.</Note>
              <div><b className="text-navy">Possible causes</b><ul className="mt-2 space-y-2">{r.hyp.map(([h, s]) => <li key={h} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-3 py-2.5"><span>{h}</span><span className="shrink-0 rounded-full bg-teal-tint px-2.5 py-1 text-xs font-semibold text-teal-dark">{s} evidence</span></li>)}</ul></div>
              <div><b className="text-navy">Still unknown</b><ul className="mt-1 list-disc space-y-1 pl-5">{r.missing.map((m) => <li key={m}>{m}</li>)}</ul></div>
              <div><b className="text-navy">Check on site</b><ul className="mt-1 list-disc space-y-1 pl-5">{r.steps.map((m) => <li key={m}>{m}</li>)}</ul></div>
            </>}
          </div>
        </Card>
      </div>
      {act && <ActionModal id={act} onClose={() => setAct(null)} />}
    </div>
  )
}
