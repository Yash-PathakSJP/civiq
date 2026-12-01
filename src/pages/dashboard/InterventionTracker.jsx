import { useState } from 'react'
import { CheckCircle2, ClipboardList, Eye, Repeat } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { PageHead, Stat, Table, Badge, Card, Empty, H3, Note } from '../../components/dashboard/kit.jsx'

const steps = ['Issue Detected', 'Action Taken', 'Follow-up', 'Recurrence Monitoring']
const outcomeCopy = {
  Reduced: 'Fewer complaints were recorded after the intervention. This is an observed change, not proof that the action caused it.',
  Recurring: 'Similar complaints continued after the recorded action. Further review may be needed.',
  'Under follow-up': 'This intervention is still being monitored. There is not enough information to describe an outcome yet.',
}

export default function InterventionTracker() {
  const { interventions: ivs } = useDemo(), [sel, setSel] = useState('I-301'), s = ivs.find((i) => i.id === sel) ?? ivs[0]
  if (!s) {
    return (
      <div className="space-y-6">
        <PageHead title="Follow-up" desc="Review what happened after each intervention. Complaint trends are observations, not proof that an action caused a change." />
        <Card><Empty>No intervention records are available yet.</Empty></Card>
      </div>
    )
  }

  const at = s.status === 'Completed' ? (s.outcome === 'Under follow-up' ? 2 : 3) : s.status === 'In Progress' ? 1 : 0
  const resultRows = [
    ['Follow-up date', s.follow],
    ['Action recorded', s.action.title],
    ['Suggested team', s.action.dept],
  ]

  return (
    <div className="space-y-6">
      <PageHead title="Follow-up" desc="Review what happened after each intervention. Complaint trends are observations, not proof that an action caused a change." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={ClipboardList} label="Total interventions" value={ivs.length} />
        <Stat icon={CheckCircle2} label="Completed" value={ivs.filter((i) => i.status === 'Completed').length} />
        <Stat icon={Eye} label="Under follow-up" value={ivs.filter((i) => i.outcome === 'Under follow-up').length} tone="amber" />
        <Stat icon={Repeat} label="Recurring after intervention" value={ivs.filter((i) => i.outcome === 'Recurring').length} tone="risk" />
      </div>

      <Card className="!p-0">
        <div className="border-b border-line px-4 py-4 sm:px-5">
          <H3>Intervention history</H3>
          <p className="-mt-2 text-xs leading-relaxed text-secondary">Select an entry to review its progress and complaint trend.</p>
        </div>
        <div className="p-3 sm:p-4">
          <Table selectedRowId={sel} rows={ivs} onRow={(i) => setSel(i.id)} rowActionText="View" rowActionLabel="View follow-up" cols={[
            ['ID', (i) => <span className="font-semibold text-navy">{i.id}</span>, (i) => i.id],
            ['Problem group', (i) => <><p className="font-semibold text-navy">{i.cluster.title}</p><p className="text-xs text-secondary">{i.cluster.locality}</p></>, (i) => i.cluster.title],
            ['Action taken', (i) => i.action.title, (i) => i.action.title],
            ['Date', (i) => i.date, (i) => i.date],
            ['Status', (i) => <Badge>{i.status}</Badge>, (i) => i.status],
            ['Follow-up', (i) => i.follow, (i) => i.follow],
            ['Complaints since', (i) => <span className="font-semibold text-navy">{i.after}</span>, (i) => i.after],
            ['Outcome', (i) => <Badge>{i.outcome}</Badge>, (i) => i.outcome],
          ]} />
        </div>
      </Card>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-teal">Selected follow-up record</p>
            <H3>{s.id}: {s.cluster.title}, {s.cluster.locality}</H3>
            <p className="-mt-2 text-sm text-secondary">{s.action.title}</p>
          </div>
          <div className="flex flex-wrap gap-2"><Badge>{s.status}</Badge><Badge>{s.outcome}</Badge></div>
        </div>

        <ol className="my-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-4" aria-label="Intervention progress">
          {steps.map((step, index) => (
            <li key={step} className={`flex min-h-12 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${index < at ? 'bg-teal-tint text-teal-dark' : index === at ? 'bg-teal text-white' : 'bg-mist text-secondary'}`}>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/80 text-xs font-bold text-navy">{index < at ? <CheckCircle2 size={14} /> : index + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(250px,.85fr)]">
          <section className="min-w-0 rounded-xl border border-line bg-white p-4 sm:p-5" aria-label="Complaint count comparison">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div><h4 className="text-sm font-bold text-navy">Complaint volume</h4><p className="mt-1 text-xs text-secondary">Recorded before and after the action date.</p></div>
              <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-semibold text-secondary">Sample data</span>
            </div>
            <div className="mt-4 h-52 min-w-0 sm:h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[{ n: 'Before', v: s.before }, { n: 'After', v: s.after }]} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
                  <CartesianGrid vertical={false} stroke="rgb(var(--civiq-border))" strokeDasharray="3 3" />
                  <XAxis dataKey="n" axisLine={false} tickLine={false} tick={{ fill: 'rgb(var(--civiq-secondary))', fontSize: 12 }} />
                  <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: 'rgb(var(--civiq-secondary))', fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: 12, borderColor: 'rgb(var(--civiq-border))', boxShadow: '0 4px 14px rgb(16 40 63 / 8%)' }} />
                  <Bar dataKey="v" name="Complaints" fill="rgb(var(--civiq-teal))" radius={[6, 6, 0, 0]} maxBarSize={56} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-mist px-3 py-2"><p className="text-[10px] font-semibold uppercase tracking-wide text-secondary">Before</p><p className="mt-0.5 text-lg font-bold text-navy">{s.before}</p></div>
              <div className="rounded-lg bg-teal-tint px-3 py-2"><p className="text-[10px] font-semibold uppercase tracking-wide text-teal-dark">After</p><p className="mt-0.5 text-lg font-bold text-navy">{s.after}</p></div>
            </div>
          </section>

          <section className="rounded-xl border border-line bg-mist p-4 sm:p-5" aria-label="Intervention outcome summary">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-teal">Outcome summary</p>
            <p className="mt-2 text-sm font-semibold text-navy">{s.outcome}</p>
            <p className="mt-1 text-sm leading-relaxed text-secondary">{outcomeCopy[s.outcome]}</p>
            <dl className="mt-4 divide-y divide-line border-t border-line text-xs">
              {resultRows.map(([label, value]) => <div key={label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 py-2.5"><dt className="font-medium text-secondary">{label}</dt><dd className="break-words font-semibold text-navy">{value}</dd></div>)}
            </dl>
          </section>
        </div>

        <div className="mt-5"><Note>Changes shown are observational. A decrease in complaints does not independently establish that an intervention caused the improvement.</Note></div>
      </Card>
    </div>
  )
}
