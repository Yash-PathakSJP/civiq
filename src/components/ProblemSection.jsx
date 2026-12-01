import { ArrowRight, RotateCcw } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead, Card } from './ui.jsx'
import Reveal from './Reveal.jsx'

const steps = ['Citizen reports an issue', 'Complaint is assigned', 'Action is taken', 'Marked resolved', 'Same issue appears again']
const records = [
  ['Drain blocked near market lane', 'Resolved', 'Visible blockage cleaned'],
  ['Drain overflowing, nearby street', 'Resolved', 'Silt removed'],
  ['Drain blocked again, same area', 'Open', 'New complaint, treated as a separate ticket'],
]

export default function ProblemSection() {
  return (
    <Wrap id="problem" className="bg-white">
      <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <div><Eyebrow>The problem</Eyebrow><H2>A complaint gets closed. Does the problem?</H2></div>
        <Lead>Closing a ticket is an administrative event—not proof that the service issue is fixed. When similar complaints are handled one at a time, repeat failures can stay hidden.</Lead>
      </div>
      <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => (
          <Reveal as="li" key={step} delay={index * 70} className={`relative list-none rounded-card border p-4 ${index === 4 ? 'border-risk/20 bg-risk-tint' : 'border-slate-200 bg-white shadow-card'}`}>
            <span className={`mb-5 grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${index === 4 ? 'bg-risk text-white' : 'bg-teal-tint text-teal'}`}>{String(index + 1).padStart(2, '0')}</span>
            <p className={`max-w-[18ch] text-sm font-semibold leading-snug ${index === 4 ? 'text-risk-dark' : 'text-navy'}`}>{step}</p>
            {index < 4 && <ArrowRight size={15} className="absolute -right-2.5 top-6 z-10 hidden text-teal lg:block" />}
          </Reveal>
        ))}
      </ol>
      <p className="mt-5 flex items-start gap-2 text-sm font-semibold text-risk-dark"><RotateCcw size={17} className="mt-0.5 shrink-0" />The cycle repeats, while each round is counted as a new case.</p>
      <div className="mt-14 border-t border-slate-200 pt-8">
        <p className="text-xs font-bold uppercase tracking-[.15em] text-slate-500">A familiar pattern</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-navy">The same drainage issue, again.</h3>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {records.map(([title, status, note], index) => (
            <Reveal key={title} delay={index * 80}>
              <Card className="h-full">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold leading-snug text-navy">{title}</p>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${status === 'Open' ? 'bg-amber-tint text-amber-dark' : 'bg-teal-tint text-teal-dark'}`}>{status}</span>
                </div>
                <p className="mt-3 text-sm text-slate-500">{note}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">Synthetic example created for demonstration.</p>
      </div>
    </Wrap>
  )
}
