import { Eye, MapPin, Crosshair, Scale, Activity, Home } from 'lucide-react'
import { Wrap, Eyebrow, H2, Lead, Card, IconBox } from './ui.jsx'
const items = [
  [Eye, 'Better visibility into recurring civic issues'], [MapPin, 'Earlier identification of possible hotspots'],
  [Crosshair, 'More focused field inspections'], [Scale, 'Evidence-informed prioritisation'],
  [Activity, 'Better monitoring after corrective action'], [Home, 'Clearer understanding of persistent local problems'],
]
export default function ImpactSection() {
  return (
    <Wrap id="impact" className="bg-white">
      <Eyebrow>Expected impact</Eyebrow>
      <H2>From reactive responses to preventive governance.</H2>
      <Lead>These are the outcomes CIVIQ is designed to support. They are intended benefits, not measured results.</Lead>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map(([I, t]) => <Card key={t} className="flex items-center gap-4"><IconBox icon={I} /><p className="font-medium text-navy">{t}</p></Card>)}
      </div>
    </Wrap>
  )
}
