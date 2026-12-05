import { ArrowRight, RotateCcw } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead, Card } from './ui.jsx'
const steps = ['Citizen reports an issue', 'Complaint is assigned', 'Action is taken', 'Marked resolved', 'Same issue appears again']
const records = [['Drain blocked near market lane', 'Resolved', 'Visible blockage cleaned'], ['Drain overflowing, nearby street', 'Resolved', 'Silt removed'], ['Drain blocked again, same area', 'Open', 'New complaint, treated as separate ticket']]
export default function ProblemSection() {
  return (
    <Wrap id="problem" className="bg-white">
      <Eyebrow>The problem</Eyebrow>
      <H2>A complaint gets resolved. But does the problem?</H2>
      <Lead>Closing a ticket is an administrative event. It does not prove the service problem is fixed. When similar complaints are handled one by one, a repeating failure can stay hidden.</Lead>
      <ol className="mt-10 grid gap-3 md:grid-cols-5">
        {steps.map((s, i) => (
          <li key={s} className={`relative rounded-xl border p-4 text-sm font-medium ${i === 4 ? 'border-risk/40 bg-risk/5 text-risk' : 'border-slate-200 bg-mist text-navy'}`}>
            <span className="mb-2 block text-xs text-slate-500">Step {i + 1}</span>{s}
            {i < 4 && <ArrowRight size={16} className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-teal md:block" />}
          </li>))}
      </ol>
      <p className="mt-4 flex items-center gap-2 text-sm font-medium text-risk"><RotateCcw size={16} /> The cycle repeats, and each round is counted as a new case.</p>
      <h3 className="mt-12 font-semibold text-navy">Illustrative example: recurring drainage blockage</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {records.map(([t, s, n]) => (
          <Card key={t}><div className="flex items-center justify-between gap-2"><p className="font-medium text-navy">{t}</p><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s === 'Open' ? 'bg-amber/15 text-amber' : 'bg-teal/10 text-teal'}`}>{s}</span></div><p className="mt-2 text-sm text-slate-500">{n}</p></Card>))}
      </div>
      <p className="mt-3 text-xs text-slate-500">Synthetic example created for demonstration.</p>
    </Wrap>
  )
}
