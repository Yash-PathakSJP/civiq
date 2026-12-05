import { Database, FileText, Network, Microscope, ClipboardCheck, Activity } from 'lucide-react'
import { Wrap, Eyebrow, H2, IconBox } from './ui.jsx'
const steps = [
  [Database, 'Data collection', 'Gather authorised grievance records and permitted civic information.'],
  [FileText, 'Complaint understanding', 'Extract category, location, description, date and key details.'],
  [Network, 'Pattern detection', 'Find duplicates, recurring complaints, clusters and trends.'],
  [Microscope, 'Root cause analysis', 'Suggest possible explanations based on the available evidence.'],
  [ClipboardCheck, 'Action recommendations', 'Propose inspections and targeted corrective measures.'],
  [Activity, 'Intervention monitoring', 'Track later complaints to see if the issue persists or returns.'],
]
export default function WorkflowSection() {
  return (
    <Wrap id="how" className="bg-white">
      <Eyebrow>How it works</Eyebrow>
      <H2>From complaint to prevention in six steps.</H2>
      <ol className="relative mt-10 space-y-6 border-l-2 border-teal/30 pl-8">
        {steps.map(([I, t, d], i) => (
          <li key={t} className="relative">
            <span className="absolute -left-[3.0rem] grid h-8 w-8 place-items-center rounded-full bg-teal text-sm font-bold text-white">{i + 1}</span>
            <div className="flex items-start gap-4"><IconBox icon={I} /><div><h3 className="font-semibold text-navy">{t}</h3><p className="text-slate-600">{d}</p></div></div>
          </li>))}
      </ol>
    </Wrap>
  )
}
