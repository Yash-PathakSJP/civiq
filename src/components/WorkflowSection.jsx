import { Wrap, Eyebrow, H2, Lead } from './ui.jsx'
import WorkflowIcon from './illustrations/WorkflowIcon.jsx'
import Reveal from './Reveal.jsx'

const steps = [
  ['intake', 'Data collection', 'Gather authorised grievance records and permitted civic information.'],
  ['understand', 'Complaint understanding', 'Extract category, location, description, date and key details.'],
  ['patterns', 'Pattern detection', 'Find duplicates, recurring complaints, clusters and trends.'],
  ['causes', 'Root cause analysis', 'Suggest possible explanations based on available evidence.'],
  ['actions', 'Action recommendations', 'Propose inspections and targeted corrective measures.'],
  ['monitor', 'Intervention monitoring', 'Track later complaints to see if the issue persists or returns.'],
]

export default function WorkflowSection() {
  return (
    <Wrap id="how" className="bg-white">
      <Eyebrow>How it works</Eyebrow>
      <H2>From complaint to prevention in six steps.</H2>
      <Lead>A clear workflow keeps evidence, recommendations and human decisions connected.</Lead>
      <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map(([icon, title, description], index) => (
          <Reveal as="li" key={title} delay={index * 80} className="list-none">
            <div className="flex h-full min-h-48 flex-col rounded-card border border-slate-200 bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-tint text-teal"><WorkflowIcon name={icon} className="h-6 w-6" /></span>
                <span className="text-xs font-bold tracking-widest text-slate-300">STEP 0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-base font-bold text-navy">{title}</h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Wrap>
  )
}
