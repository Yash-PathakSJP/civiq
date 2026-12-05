import { Wrap, Eyebrow, H2 } from './ui.jsx'
const status = [['Reported', 'A source described it; not confirmed'], ['Corroborated', 'Independent signals look consistent'], ['Officially verified', 'Confirmed by a competent authority'], ['Synthetic', 'Demo data, not a real event']]
const rules = ['Evidence before conclusions.', 'Human verification before official action.', 'Uncertainty is shown, not hidden.', 'Citizen data is protected and minimised.', 'AI-generated root causes are hypotheses, not confirmed facts.', 'Recording an intervention never marks an issue as resolved automatically.']
export default function ResponsibleAISection() {
  return (
    <Wrap id="about" className="bg-mist">
      <Eyebrow>Responsible AI and vision</Eyebrow>
      <H2>Intelligence that supports people. Not replaces them.</H2>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <ul className="space-y-3">{rules.map((r) => <li key={r} className="rounded-lg border-l-4 border-teal bg-white px-4 py-3 text-navy shadow-sm">{r}</li>)}</ul>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <h3 className="font-semibold text-navy">Every signal carries a verification label</h3>
          <dl className="mt-4 space-y-3">{status.map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-36 shrink-0 font-medium text-teal">{k}</dt><dd className="text-sm text-slate-600">{v}</dd></div>)}</dl>
        </div>
      </div>
      <blockquote className="mt-12 max-w-3xl text-2xl font-semibold leading-snug text-navy">A future where civic issues are not only reported and resolved, but understood and prevented.</blockquote>
    </Wrap>
  )
}
