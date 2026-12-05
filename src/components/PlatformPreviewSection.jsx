import { LayoutDashboard, Network, Microscope, ListChecks, LineChart, Table2 } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead, Card, IconBox, Cta } from './ui.jsx'
const mods = [
  [LayoutDashboard, 'Overview Dashboard', 'Grievances, recurring issues, hotspots, priority alerts and complaint trends in one view.'],
  [Network, 'Issue Intelligence', 'Similar complaints grouped into issue clusters by locality and pattern.'],
  [Microscope, 'Root Cause Analysis', 'Related complaints, evidence, possible causes, confidence, uncertainty and verification steps.'],
  [ListChecks, 'Action Centre', 'Recommended inspections and corrective actions with priority and status.'],
  [LineChart, 'Intervention Tracker', 'Actions taken, and whether similar complaints return afterwards.'],
  [Table2, 'Data Explorer', 'Browse records by source, date, category, locality and verification status.'],
]
export default function PlatformPreviewSection() {
  return (
    <Wrap id="platform" className="bg-mist">
      <Eyebrow>The platform</Eyebrow>
      <H2>Six modules, one connected workflow.</H2>
      <Lead>The demo dashboard runs on clearly labelled sample data.</Lead>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {mods.map(([I, t, d]) => (
          <Card key={t} className="border-t-4 border-t-teal"><IconBox icon={I} /><h3 className="mt-4 font-semibold text-navy">{t}</h3><p className="mt-2 text-sm text-slate-600">{d}</p></Card>))}
      </div>
      <div className="mt-10"><Cta>Explore CIVIQ Dashboard →</Cta></div>
    </Wrap>
  )
}
