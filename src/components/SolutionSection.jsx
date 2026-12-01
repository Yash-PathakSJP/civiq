import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead } from './ui.jsx'
import Reveal from './Reveal.jsx'

const flow = ['Complaints', 'Intelligence', 'Root cause', 'Action', 'Monitoring']
const capabilities = [
  'Connects related complaints',
  'Detects duplicate and recurring issues',
  'Finds patterns across localities and time',
  'Suggests possible root causes with evidence',
  'Prioritises by risk and recurrence',
  'Recommends focused inspections and actions',
  'Tracks whether an issue returns after action',
]

export default function SolutionSection() {
  return (
    <Wrap id="solution" className="relative overflow-hidden bg-navy">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
      <div className="relative">
        <div className="max-w-3xl"><Eyebrow light>Our solution</Eyebrow><H2 light>Move beyond complaint management. Understand the civic problem.</H2><Lead light>CIVIQ adds an intelligence layer alongside existing grievance systems. It does not replace them.</Lead></div>
        <ol className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {flow.map((step, index) => (
            <Reveal as="li" key={step} delay={index * 80} className="flex list-none items-center gap-2">
              <span className="flex min-h-14 flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[.06] px-4 py-3 text-sm font-semibold text-white"><span className="text-xs font-bold text-cyan-200">0{index + 1}</span>{step}</span>
              {index < flow.length - 1 && <ArrowRight size={14} className="hidden shrink-0 text-cyan-200 lg:block" />}
            </Reveal>
          ))}
        </ol>
        <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal as="li" key={capability} delay={index * 60} className="flex list-none items-start gap-3 rounded-xl border border-white/[.08] bg-white/[.035] px-4 py-3 text-sm leading-relaxed text-slate-200">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-light" />{capability}
            </Reveal>
          ))}
        </ul>
        <div className="mt-8 flex max-w-3xl items-start gap-3 rounded-card border border-amber/25 bg-amber-tint p-4 text-sm leading-relaxed text-amber-dark">
          <ShieldCheck size={18} className="mt-0.5 shrink-0" />
          <p>AI supports analysis and suggestions. Officers and domain experts verify findings and make every official decision.</p>
        </div>
      </div>
    </Wrap>
  )
}
