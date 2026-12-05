import { Repeat, Search, ShieldAlert, Layers, RefreshCw } from 'lucide-react'
import { Wrap, Eyebrow, H2, Card, IconBox } from './ui.jsx'
const items = [
  [Repeat, 'Repeat Failure Detection', 'Spots when similar complaints return after earlier ones were closed.', 'risk'],
  [Search, 'Evidence-Backed Root Cause Assistant', 'Builds hypotheses from complaint clusters and shows the records behind each one, instead of unsupported guesses.'],
  [ShieldAlert, 'Risk-Aware Prioritisation', 'Weighs recurrence, severity signals, duration, frequency and evidence quality, not just complaint volume.', 'amber'],
  [Layers, 'Multi-Source Civic Intelligence', 'Can bring in authorised records, citizen reports and public information, each with a verification label.'],
  [RefreshCw, 'Intervention Feedback Loop', 'Links each recommended action to the complaints that follow, so teams can see whether the issue persists.'],
]
export default function DifferentiatorsSection() {
  return (
    <Wrap id="different" className="bg-mist">
      <Eyebrow>What makes CIVIQ different</Eyebrow>
      <H2>Built to find the cause, not just count the complaints.</H2>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map(([I, t, d, tone], i) => (
          <Card key={t} className={i === 0 ? 'lg:col-span-2' : ''}><IconBox icon={I} tone={tone} /><h3 className="mt-4 font-semibold text-navy">{t}</h3><p className="mt-2 text-slate-600">{d}</p></Card>))}
      </div>
    </Wrap>
  )
}
