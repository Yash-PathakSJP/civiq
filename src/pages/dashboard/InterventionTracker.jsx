import { useState } from 'react'
import { ClipboardList, CheckCircle2, Eye, Repeat } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { PageHead, Stat, Table, Badge, Card, H3, Note } from '../../components/dashboard/kit.jsx'
export default function InterventionTracker() {
  const { interventions: ivs } = useDemo(), [sel, setSel] = useState('I-301'), s = ivs.find((i) => i.id === sel)
  const steps = ['Issue Detected', 'Action Taken', 'Follow-up', 'Recurrence Monitoring']
  const at = s.status === 'Completed' ? (s.outcome === 'Under follow-up' ? 2 : 3) : s.status === 'In Progress' ? 1 : 0
  return (
    <div className="space-y-6">
      <PageHead title="Intervention Tracker" desc="Monitor interventions and understand whether recurring civic issues persist or reappear." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat icon={ClipboardList} label="Total Interventions" value={ivs.length} /><Stat icon={CheckCircle2} label="Completed" value={ivs.filter((i) => i.status === 'Completed').length} /><Stat icon={Eye} label="Under Follow-up" value={ivs.filter((i) => i.outcome === 'Under follow-up').length} tone="amber" /><Stat icon={Repeat} label="Recurring After Intervention" value={ivs.filter((i) => i.outcome === 'Recurring').length} tone="risk" /></div>
      <Table rows={ivs} onRow={(i) => setSel(i.id)} cols={[['ID', (i) => i.id], ['Cluster', (i) => <><p className="font-medium text-navy">{i.cluster.title}</p><p className="text-xs text-slate-500">{i.cluster.locality}</p></>], ['Action taken', (i) => i.action.title], ['Date', (i) => i.date], ['Status', (i) => <Badge>{i.status}</Badge>], ['Follow-up', (i) => i.follow], ['Later complaints', (i) => i.after], ['Outcome', (i) => <Badge>{i.outcome}</Badge>]]} />
      <Card><H3>{s.id}: {s.cluster.title}, {s.cluster.locality}</H3>
        <ol className="mb-4 grid gap-2 sm:grid-cols-4">{steps.map((t, i) => <li key={t} className={`rounded-lg p-3 text-sm font-medium ${i <= at ? 'bg-teal text-white' : 'bg-mist text-slate-500'}`}>{t}</li>)}</ol>
        <div className="h-48 max-w-md"><ResponsiveContainer><BarChart data={[{ n: 'Before', v: s.before }, { n: 'After', v: s.after }]}><XAxis dataKey="n" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="v" name="Complaints" fill="#1B7180" /></BarChart></ResponsiveContainer></div>
        {s.outcome === 'Reduced' && <p className="mt-2 text-sm">Similar complaints appear to have reduced after the recorded intervention.</p>}
        {s.outcome === 'Recurring' && <p className="mt-2 text-sm text-risk">Similar complaints continued after this action. Deeper investigation may be needed.</p>}
        <div className="mt-3"><Note>Changes shown are observational. A decrease in complaints does not independently establish that an intervention caused the improvement.</Note></div></Card>
    </div>
  )
}
