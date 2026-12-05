import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Network, Repeat, ShieldAlert, Sparkles } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { PageHead, Stat, Card, H3, Badge, Btn } from '../../components/dashboard/kit.jsx'
import ClusterBrowser from '../../components/dashboard/ClusterBrowser.jsx'
export default function IssueIntelligence() {
  const { clusters, complaints } = useDemo(), nav = useNavigate(), [sel, setSel] = useState(null)
  const c = clusters.find((x) => x.id === sel), cs = c && complaints.filter((x) => x.clusterId === c.id)
  return (
    <div className="space-y-6">
      <PageHead title="Issue Intelligence" desc="Explore complaint clusters, identify recurring patterns, and understand which civic issues need attention." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={Network} label="Total Clusters" value={clusters.length} /><Stat icon={Repeat} label="Recurring Clusters" value={clusters.filter((x) => x.recurrence >= 50).length} tone="amber" />
        <Stat icon={ShieldAlert} label="High-Priority Clusters" value={clusters.filter((x) => x.priority === 'High').length} tone="risk" /><Stat icon={Sparkles} label="Newly Emerging" value={clusters.filter((x) => x.emerging).length} note="First report within the last 30 days" /></div>
      <ClusterBrowser full onSelect={(x) => setSel(x.id)} />
      {c && <Card><H3 right={<Btn onClick={() => nav(`/dashboard/root-cause?c=${c.id}`)}>View Root Cause Analysis</Btn>}>{c.id}: {c.title}, {c.locality}</H3>
        <div className="grid gap-6 lg:grid-cols-2"><div><p className="font-medium">Related complaints</p><ul className="mt-2 space-y-2 text-sm">{cs.map((x) => <li key={x.id} className="flex gap-3"><span className="w-24 shrink-0 text-slate-500">{x.date}</span><span className="flex-1">{x.description}</span><Badge>{x.status}</Badge></li>)}</ul></div>
          <div className="space-y-3 text-sm"><p><b>Location:</b> {c.locality}, {c.area} (demo locality)</p><p><b>Why grouped:</b> same category and locality, with similar wording in the descriptions.</p><p><b>Recurrence history:</b> {c.recurrence == null ? 'No closures recorded yet.' : `${c.recurrence}% of closed complaints were followed by a similar one within 30 days.`}</p><p><b>Priority reasoning:</b> {c.why}</p></div></div></Card>}
    </div>
  )
}
