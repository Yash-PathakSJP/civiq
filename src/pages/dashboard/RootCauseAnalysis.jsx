import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { rca } from '../../data/demo.js'
import { PageHead, Card, H3, Badge, Btn, Note, Sel } from '../../components/dashboard/kit.jsx'
export default function RootCauseAnalysis() {
  const { clusters, complaints } = useDemo(), [sp, setSp] = useSearchParams(), id = sp.get('c') || 'C-101'
  const c = clusters.find((x) => x.id === id) || clusters[0], r = rca[c.id], cs = complaints.filter((x) => x.clusterId === c.id)
  const [st, setSt] = useState('idle')
  useEffect(() => setSt('idle'), [c.id])
  const run = () => { setSt('loading'); setTimeout(() => setSt('done'), 1200) }
  const ev = cs.flatMap((x, i) => [[x.date, `${i ? 'Similar complaint reported again' : 'Complaint submitted'} (${x.id})`, x.status === 'Open'], ...(x.status === 'Resolved' ? [[x.date, 'Complaint assigned, action recorded, marked closed', false]] : [])])
  return (
    <div className="space-y-6">
      <PageHead title="Root Cause Analysis" desc="Understand recurring civic issues through complaint patterns, supporting evidence, and explainable AI-assisted analysis." />
      <div className="max-w-sm"><Sel label="Issue cluster" value={c.id} onChange={(v) => setSp({ c: v })} options={clusters.map((x) => x.id)} /></div>
      <Card><div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-bold text-navy">{c.title}, {c.locality}</h2><Badge>{c.priority}</Badge></div>
        <p className="mt-2 text-sm text-slate-600">{c.id} · {c.count} complaints · recurrence {c.recurrence == null ? '—' : c.recurrence + '%'} · first {c.first} · last {c.last}</p></Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card><H3>Complaint history</H3><ol className="space-y-2 border-l-2 border-teal/30 pl-4 text-sm">{ev.map(([d, t, o], i) => <li key={i}><span className="text-slate-500">{d}</span> · <span className={o ? 'font-medium text-risk' : ''}>{t}</span></li>)}</ol></Card>
        <Card><H3>Evidence</H3><ul className="space-y-3 text-sm">{cs.slice(-4).map((x) => <li key={x.id} className="rounded-lg bg-mist p-3"><p>{x.description}</p><p className="mt-1 flex flex-wrap gap-2 text-xs text-slate-500">{x.id} · {x.source}<Badge>{x.verification}</Badge><Badge>Synthetic Demo Data</Badge></p></li>)}</ul>
          <div className="mt-3 grid h-16 place-items-center rounded-lg border border-dashed border-slate-300 text-xs text-slate-400">Citizen photo placeholder (none in demo)</div></Card>
      </div>
      <Card><H3 right={<Btn onClick={run} disabled={st === 'loading'}>{st === 'loading' ? 'Analysing…' : 'Generate AI Analysis'}</Btn>}>AI analysis</H3>
        <div className="space-y-3 text-sm"><p><b>1. Problem summary:</b> {r.summary}</p><div><b>2. Observed patterns (from data):</b><ul className="list-disc pl-5">{r.patterns.map((p) => <li key={p}>{p}</li>)}</ul></div>
          {st === 'idle' && <p className="rounded-lg bg-mist p-4 text-slate-500">Hypotheses, evidence strength, missing information and verification steps appear after you generate the analysis.</p>}
          {st === 'loading' && <p className="rounded-lg bg-mist p-4">Preparing demo analysis…</p>}
          {st === 'done' && <><Note>Demo Analysis — Illustrative AI Output. Generated in the browser from sample data, not by a live model.</Note>
            <div><b>3 to 5. Possible hypotheses (not confirmed) and evidence strength:</b><ul className="mt-1 space-y-1">{r.hyp.map(([h, s]) => <li key={h} className="flex justify-between gap-3 rounded-lg bg-mist px-3 py-2"><span>{h}</span><Badge>{s}</Badge></li>)}</ul><p className="mt-1 text-xs text-slate-500">Supporting evidence: the complaint records and patterns above. Strength is a cautious demo label.</p></div>
            <div><b>6. Missing information:</b><ul className="list-disc pl-5">{r.missing.map((m) => <li key={m}>{m}</li>)}</ul></div>
            <div><b>7. Recommended verification:</b><ul className="list-disc pl-5">{r.steps.map((m) => <li key={m}>{m}</li>)}</ul></div></>}
        </div></Card>
    </div>
  )
}
