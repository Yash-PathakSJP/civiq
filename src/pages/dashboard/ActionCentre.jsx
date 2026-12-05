import { useState } from 'react'
import { Clock, ShieldAlert, Loader, CheckCircle2 } from 'lucide-react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { PageHead, Stat, Table, Badge, Btn, Note } from '../../components/dashboard/kit.jsx'
import ActionModal from '../../components/dashboard/ActionModal.jsx'
export default function ActionCentre() {
  const { actions, clusters } = useDemo(), [sel, setSel] = useState(null)
  const k = (a) => clusters.find((c) => c.id === a.clusterId), n = (s) => actions.filter((a) => a.status === s).length
  const rows = actions.map((a) => ({ ...a, c: k(a) }))
  return (
    <div className="space-y-6">
      <PageHead title="Action Centre" desc="Turn civic intelligence into focused, trackable actions." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat icon={Clock} label="Pending Actions" value={n('Pending')} tone="amber" /><Stat icon={ShieldAlert} label="High-Priority Actions" value={rows.filter((a) => a.c.priority === 'High' && a.status !== 'Completed').length} tone="risk" /><Stat icon={Loader} label="In Progress" value={n('In Progress')} /><Stat icon={CheckCircle2} label="Completed Demo Actions" value={n('Completed')} /></div>
      <Note>Simulated actions. Nothing is submitted to any government department.</Note>
      <Table rows={rows} onRow={(a) => setSel(a.id)} cols={[['Action', (a) => <><p className="font-medium text-navy">{a.title}</p><p className="text-xs text-slate-500">{a.id} · {a.c.id}</p></>], ['Locality', (a) => a.c.locality], ['Priority', (a) => <Badge>{a.c.priority}</Badge>], ['Suggested team', (a) => a.dept], ['Status', (a) => <Badge>{a.status}</Badge>], ['Created', (a) => a.created], ['', (a) => <Btn ghost onClick={() => setSel(a.id)}>Open</Btn>]]} />
      {sel && <ActionModal id={sel} onClose={() => setSel(null)} />}
    </div>
  )
}
