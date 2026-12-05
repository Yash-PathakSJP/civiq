import { ArrowRight } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead } from './ui.jsx'
const flow = ['Complaints', 'Intelligence', 'Root cause', 'Action', 'Monitoring']
const caps = ['Connects related complaints', 'Detects duplicate and recurring issues', 'Finds patterns across localities and time', 'Suggests possible root causes with evidence', 'Prioritises by risk and recurrence', 'Recommends focused inspections and actions', 'Tracks whether the issue returns after action']
export default function SolutionSection() {
  return (
    <Wrap id="solution" className="bg-navy">
      <Eyebrow light>Our solution</Eyebrow>
      <H2 light>Move beyond complaint management. Start understanding civic problems.</H2>
      <Lead light>CIVIQ is an intelligence layer that works alongside existing grievance systems. It does not replace them.</Lead>
      <div className="mt-10 flex flex-wrap items-center gap-2">
        {flow.map((f, i) => (<span key={f} className="flex items-center gap-2"><span className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white">{f}</span>{i < 4 && <ArrowRight size={16} className="text-cyan-300" />}</span>))}
      </div>
      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {caps.map((c) => <li key={c} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-slate-200">{c}</li>)}
      </ul>
      <p className="mt-8 max-w-2xl rounded-lg border border-amber/40 bg-amber/10 p-4 text-sm text-amber">AI assists officials with analysis and suggestions. Officers and domain experts verify findings and make every official decision.</p>
    </Wrap>
  )
}
