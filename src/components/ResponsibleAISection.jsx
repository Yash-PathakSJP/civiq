import { ShieldCheck } from 'lucide-react'
import { Wrap, Eyebrow, H2, Card } from './ui.jsx'
import Reveal from './Reveal.jsx'

const status = [
  ['Reported', 'A source described it; not confirmed', 'bg-amber-tint text-amber-dark'],
  ['Corroborated', 'Independent signals look consistent', 'bg-teal-tint text-teal-dark'],
  ['Officially verified', 'Confirmed by a competent authority', 'bg-navy text-white'],
  ['Synthetic', 'Demo data, not a real event', 'bg-slate-100 text-slate-600'],
]
const rules = [
  'Evidence before conclusions.',
  'Human verification before official action.',
  'Uncertainty is shown, not hidden.',
  'Citizen data is protected and minimised.',
  'AI-generated root causes are hypotheses, not confirmed facts.',
  'Recording an intervention never marks an issue resolved automatically.',
]

export default function ResponsibleAISection() {
  return (
    <Wrap id="about" className="bg-mist">
      <div className="max-w-3xl"><Eyebrow>Responsible AI and vision</Eyebrow><H2>Intelligence that supports people. Never replaces them.</H2></div>
      <div className="mt-9 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
        <ul className="grid gap-2 sm:grid-cols-2">
          {rules.map((rule, index) => (
            <Reveal as="li" key={rule} delay={index * 60} className="list-none">
              <div className="flex h-full min-h-20 items-start gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-4 text-sm font-medium leading-relaxed text-navy shadow-sm"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal" />{rule}</div>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={90}>
          <Card className="h-full">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal-tint text-teal"><ShieldCheck size={20} /></span>
              <div><h3 className="font-bold text-navy">Every signal carries a label</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">See what is reported, verified, or only part of the demo.</p></div>
            </div>
            <dl className="mt-6 space-y-3">
              {status.map(([label, description, tone]) => (
                <div key={label} className="flex flex-col gap-1.5 border-t border-slate-100 pt-3 sm:flex-row sm:items-start sm:gap-3">
                  <dt className={`w-fit shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${tone}`}>{label}</dt>
                  <dd className="text-xs leading-relaxed text-slate-600">{description}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
      <blockquote className="mt-10 max-w-3xl border-l-2 border-teal pl-5 text-xl font-semibold leading-snug text-navy sm:text-2xl">A future where civic issues are not only reported and resolved, but understood and prevented.</blockquote>
    </Wrap>
  )
}
