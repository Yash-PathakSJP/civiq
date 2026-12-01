import { Eye, MapPin, Crosshair, Scale, Activity, Home } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead, Card, IconBox } from './ui.jsx'
import Reveal from './Reveal.jsx'

const items = [
  [Eye, 'Better visibility into recurring civic issues'],
  [MapPin, 'Earlier identification of possible hotspots'],
  [Crosshair, 'More focused field inspections'],
  [Scale, 'Evidence-informed prioritisation'],
  [Activity, 'Better monitoring after corrective action'],
  [Home, 'Clearer understanding of persistent local problems'],
]

export default function ImpactSection() {
  return (
    <Wrap id="impact" className="bg-white">
      <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <div><Eyebrow>Expected impact</Eyebrow><H2>From reactive responses to preventive governance.</H2></div>
        <Lead>These are the outcomes CIVIQ is designed to support. They are intended benefits, not measured results.</Lead>
      </div>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([Icon, title], index) => (
          <Reveal key={title} delay={index * 70}>
            <Card className="flex h-full min-h-28 items-center gap-4 transition duration-300 hover:-translate-y-1"><IconBox icon={Icon} /><p className="max-w-prose font-semibold leading-snug text-navy">{title}</p></Card>
          </Reveal>
        ))}
      </div>
    </Wrap>
  )
}
