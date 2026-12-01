import { useState } from 'react'
import { ArrowUpRight, MapPin, Repeat2, Rows3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { clusters, complaints, rca } from '../data/demo.js'
import AnimatedNumber from './AnimatedNumber.jsx'
import { Card, Eyebrow, H2, Lead, Wrap } from './ui.jsx'

const byVolume = [...clusters].sort((a, b) => b.count - a.count)
const largestGroup = Math.max(...clusters.map((cluster) => cluster.count))
const recurringGroups = clusters.filter((cluster) => cluster.recurrence >= 50).length

function Metric({ label, value, suffix = '' }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/70 px-4 py-4">
      <p className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{value == null ? '—' : <AnimatedNumber value={value} suffix={suffix} />}</p>
      <p className="mt-1 text-[11px] font-semibold text-secondary">{label}</p>
    </div>
  )
}

export default function InsightsStorySection() {
  const [selectedId, setSelectedId] = useState(byVolume[0]?.id)
  const selected = clusters.find((cluster) => cluster.id === selectedId) ?? clusters[0]
  const analysis = rca[selected.id]

  return (
    <Wrap id="intelligence" className="bg-mist">
      <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
        <div><Eyebrow>From signals to causes</Eyebrow><H2>One place can carry many reports.</H2></div>
        <Lead>See how CIVIQ connects repeat complaints to their locality, evidence and next investigation—without turning a hypothesis into a conclusion.</Lead>
      </div>

      <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1.15fr_.85fr]">
        <Card className="overflow-hidden !p-0">
          <div className="border-b border-line bg-white px-5 py-5 sm:px-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-teal">Selected problem group · synthetic demo</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-navy sm:text-2xl">{selected.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-secondary"><MapPin size={14} className="text-teal" />{selected.locality} · {selected.area}</p>
              </div>
              <Link to={`/dashboard/root-cause?c=${selected.id}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-navy transition hover:border-teal/40 hover:bg-teal-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-teal">
                Open analysis <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <Metric label="Similar reports" value={selected.count} />
              <Metric label="Still open" value={selected.openCount} />
              <Metric label="Repeat rate" value={selected.recurrence} suffix="%" />
            </div>
          </div>
          <div className="grid gap-5 bg-[#f7f7f1] p-5 sm:p-7 md:grid-cols-[.8fr_1.2fr]">
            <div className="flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.14em] text-teal">Pattern summary</p>
                <p className="mt-2 text-sm leading-relaxed text-navy">{analysis.summary}</p>
              </div>
              <p className="text-[10px] leading-relaxed text-secondary">Possible explanations are not confirmed findings. Verify with a qualified team.</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-4">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold text-navy"><Rows3 size={15} className="text-teal" />Evidence in the reports</p>
              <ul className="space-y-2">
                {analysis.patterns.slice(0, 3).map((pattern) => (
                  <li key={pattern} className="flex gap-2 text-xs leading-relaxed text-secondary"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-light" />{pattern}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-teal">Locality signals</p><h3 className="mt-2 text-lg font-bold text-navy">Where reports cluster</h3></div>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-tint text-teal"><MapPin size={18} /></span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-secondary">Select a locality group to inspect the supporting pattern.</p>
          <div className="mt-5 flex-1 space-y-3">
            {byVolume.map((cluster) => (
              <button
                type="button"
                key={cluster.id}
                onClick={() => setSelectedId(cluster.id)}
                aria-pressed={selected.id === cluster.id}
                className={`w-full rounded-xl p-2.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal ${selected.id === cluster.id ? 'bg-teal-tint/70' : 'hover:bg-mist'}`}
              >
                <span className="flex items-center justify-between gap-3 text-xs">
                  <span className="min-w-0"><span className="block truncate font-semibold text-navy">{cluster.locality}</span><span className="text-[10px] text-secondary">{cluster.title}</span></span>
                  <span className="shrink-0 font-bold text-navy">{cluster.count}</span>
                </span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-mist"><span className="block h-full rounded-full bg-teal transition-[width] duration-500" style={{ width: `${Math.max(8, (cluster.count / largestGroup) * 100)}%` }} /></span>
              </button>
            ))}
          </div>
          <p className="mt-4 border-t border-line pt-3 text-[10px] leading-relaxed text-secondary">Complaint counts are synthetic demo records, not live public-service measurements.</p>
        </Card>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-tint text-teal"><Rows3 size={16} /></span><p className="text-xs font-semibold text-navy"><AnimatedNumber value={complaints.length} /> complaint records<span className="mt-0.5 block text-[10px] font-normal text-secondary">in the sample dataset</span></p></div>
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-tint text-teal"><MapPin size={16} /></span><p className="text-xs font-semibold text-navy"><AnimatedNumber value={clusters.length} /> problem groups<span className="mt-0.5 block text-[10px] font-normal text-secondary">formed from related reports</span></p></div>
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-tint text-amber-dark"><Repeat2 size={16} /></span><p className="text-xs font-semibold text-navy"><AnimatedNumber value={recurringGroups} /> recurrence signals<span className="mt-0.5 block text-[10px] font-normal text-secondary">groups at or above 50% repeat rate</span></p></div>
      </div>
    </Wrap>
  )
}
