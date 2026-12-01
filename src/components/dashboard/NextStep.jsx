import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { Btn } from './kit.jsx'

// One clear answer to "what do I do now?" for a problem group.
export default function NextStep({ clusterId, onAct }) {
  const { stepFor } = useDemo(), nav = useNavigate(), s = stepFor(clusterId)
  const click = () => (s.action ? onAct(s.action.id) : nav('/dashboard/interventions'))
  const tone = s.kind === 'assign' ? 'border-amber/35 bg-amber-tint' : s.kind === 'doing' ? 'border-teal/25 bg-teal-tint' : 'border-line bg-mist'
  return (
    <div className={`flex flex-col items-start gap-3 rounded-xl border-l-4 p-4 sm:flex-row sm:items-center sm:justify-between ${tone}`}>
      <div className="min-w-0 sm:flex-1">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Your next step</p>
        <p className="mt-0.5 font-semibold text-navy">{s.text}</p>
        <p className="text-sm text-slate-600">{s.hint}</p>
      </div>
      <Btn onClick={click}>{s.cta} <ArrowRight size={16} /></Btn>
    </div>
  )
}
