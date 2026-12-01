import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, MapPin } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { rca } from '../../data/demo.js'
import { Card, H3, Badge, Btn, Note } from '../../components/dashboard/kit.jsx'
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
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3"><h1 className="text-2xl font-bold text-navy md:text-3xl">{c.title}</h1><Badge>{c.priority}</Badge></div>
          <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-secondary"><MapPin size={14} className="shrink-0 text-teal" />{c.locality}, {c.area} · {c.count} similar complaints · {c.openCount} still open · {c.first} to {c.last}</p>
        </div>
        <label className="w-64 text-sm text-slate-600"><span className="mb-1 block font-medium">Switch group</span><select value={c.id} onChange={(e) => setSp({ c: e.target.value })} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800">{clusters.map((x) => <option key={x.id} value={x.id}>{x.title}, {x.locality}</option>)}</select></label>
      </div>

      <NextStep clusterId={c.id} onAct={setAct} />

      <Card>
        <H3>The {c.count} complaints in this group</H3>
        <p className="mb-3 text-sm text-slate-600">{c.recurrence == null ? 'No complaints have been closed yet.' : `${c.recurrence}% of closed complaints were followed by a similar one within 30 days.`}</p>
        <ul className="divide-y divide-line text-sm">{cs.slice().reverse().map((x) => <li key={x.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3"><span className="w-24 shrink-0 whitespace-nowrap text-xs font-medium text-secondary">{x.date}</span><span className="min-w-0 flex-1 leading-relaxed">{x.description}</span><span className="text-xs text-slate-400">{x.id}</span><Badge>{x.status}</Badge></li>)}</ul>
      </Card>

      <Card>
        <H3 right={<Btn ghost onClick={run} disabled={status === 'loading'}>{status === 'loading' ? 'Analysing…' : 'Why does this keep happening?'}</Btn>}>Possible causes to check</H3>
        <div className="space-y-3 text-sm">
          <p>{r.summary}</p>
          <div><b>What the complaints show:</b><ul className="list-disc pl-5">{r.patterns.map((p) => <li key={p}>{p}</li>)}</ul></div>
          {status === 'idle' && <p className="rounded-lg bg-mist p-4 text-slate-500">Press the button to see possible causes, what is still unknown, and what to check on site.</p>}
          {status === 'loading' && <p className="rounded-lg bg-mist p-4" role="status">Preparing demo analysis…</p>}
          {status === 'done' && <>
            <Note>Demo analysis, not from a live AI model. These are possible causes to verify, not confirmed findings.</Note>
            <div><b>Possible causes:</b><ul className="mt-1 space-y-1">{r.hyp.map(([h, s]) => <li key={h} className="flex justify-between gap-3 rounded-lg bg-mist px-3 py-2"><span>{h}</span><span className="shrink-0 text-xs text-slate-500">{s} evidence</span></li>)}</ul></div>
            <div><b>Still unknown:</b><ul className="list-disc pl-5">{r.missing.map((m) => <li key={m}>{m}</li>)}</ul></div>
            <div><b>Check on site:</b><ul className="list-disc pl-5">{r.steps.map((m) => <li key={m}>{m}</li>)}</ul></div></>}
        </div>
      </Card>
      {act && <ActionModal id={act} onClose={() => setAct(null)} />}
    </div>
  )
}
