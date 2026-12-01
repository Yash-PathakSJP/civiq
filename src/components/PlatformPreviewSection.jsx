import { LayoutDashboard, Network, Microscope, ListChecks, LineChart, Table2 } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead, Card, IconBox, Cta } from './ui.jsx'
import MapIllustration from './illustrations/MapIllustration.jsx'
import Reveal from './Reveal.jsx'

const modules = [
  [LayoutDashboard, 'Overview dashboard', 'Grievances, recurring issues, hotspots and complaint trends in one view.'],
  [Network, 'Issue intelligence', 'Similar complaints grouped into issue clusters by locality and pattern.'],
  [Microscope, 'Root cause analysis', 'Evidence, possible causes, uncertainty and verification steps.'],
  [ListChecks, 'Action centre', 'Recommended inspections and corrective actions with priority and status.'],
  [LineChart, 'Intervention tracker', 'Actions taken, and whether similar complaints return afterwards.'],
  [Table2, 'Data explorer', 'Browse records by source, date, category, locality and verification status.'],
]

export default function PlatformPreviewSection() {
  return (
    <Wrap id="platform" className="bg-mist">
      <div className="grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
        <div>
          <Eyebrow>The platform</Eyebrow>
          <H2>Six modules. One connected workflow.</H2>
          <Lead>The demo dashboard brings each stage together with clearly labelled synthetic sample data.</Lead>
          <div className="mt-6"><Cta>Explore CIVIQ Dashboard <span aria-hidden="true">→</span></Cta></div>
        </div>
        <Reveal delay={90} className="relative mx-auto w-full max-w-2xl">
          <div className="absolute -inset-2 -z-10 rounded-[2rem] bg-teal/10 blur-xl" />
          <MapIllustration className="block h-auto w-full rounded-card border border-white shadow-card" />
          <p className="mt-2 text-center text-[10px] font-medium text-slate-500">Illustrative map · not real coordinates</p>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(([Icon, title, description], index) => (
          <Reveal key={title} delay={index * 80}>
            <Card className="h-full min-h-48 transition duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-3"><IconBox icon={Icon} /><span className="text-xs font-bold tracking-widest text-slate-300">0{index + 1}</span></div>
              <h3 className="mt-4 text-base font-bold text-navy">{title}</h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-600">{description}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Wrap>
  )
}
