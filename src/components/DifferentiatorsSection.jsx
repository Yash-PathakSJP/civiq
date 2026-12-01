import { Repeat, Search, ShieldAlert, Layers, RefreshCw } from 'lucide-react'
import { Wrap, Eyebrow, H2, Card, IconBox } from './ui.jsx'
import Reveal from './Reveal.jsx'

const items = [
  [Repeat, 'Repeat failure detection', 'Spots when similar complaints return after earlier ones were closed.', 'risk'],
  [Search, 'Evidence-backed root cause assistant', 'Builds hypotheses from complaint clusters and shows the records behind each one.'],
  [ShieldAlert, 'Risk-aware prioritisation', 'Weighs recurrence, severity, duration, frequency and evidence quality—not just complaint volume.', 'amber'],
  [Layers, 'Multi-source civic intelligence', 'Brings authorised records, citizen reports and public information together with verification labels.'],
  [RefreshCw, 'Intervention feedback loop', 'Connects recommended actions to later complaints, so teams can see whether the issue persists.'],
]

export default function DifferentiatorsSection() {
  return (
    <Wrap id="different" className="bg-mist">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div><Eyebrow>What makes CIVIQ different</Eyebrow><H2>Find the cause, not just count the complaints.</H2></div>
        <p className="max-w-prose text-sm leading-relaxed text-slate-600">A connected view of repeat patterns, evidence and follow-through—designed to support better decisions.</p>
      </div>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {items.map(([Icon, title, description, tone], index) => (
          <Reveal key={title} delay={index * 80} className={index === 0 || index === 3 ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-2'}>
            <Card className="h-full min-h-52 transition duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-4"><IconBox icon={Icon} tone={tone} /><span className="text-xs font-bold tracking-widest text-slate-300">0{index + 1}</span></div>
              <h3 className="mt-5 text-lg font-bold leading-snug text-navy">{title}</h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-600">{description}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Wrap>
  )
}
