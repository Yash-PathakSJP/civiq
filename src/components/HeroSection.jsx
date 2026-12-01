import { Activity, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { clusters, complaints } from '../data/demo.js'
import AnimatedNumber from './AnimatedNumber.jsx'
import Reveal from './Reveal.jsx'
import { Cta, Wrap } from './ui.jsx'

const cluster = clusters.find((item) => item.id === 'C-101')
const records = complaints.filter((item) => item.clusterId === cluster.id)
const months = [['Aug', '08'], ['Sep', '09'], ['Oct', '10'], ['Nov', '11']].map(([label, month]) => ({
  label,
  count: records.filter((record) => record.date.slice(5, 7) === month).length,
}))
const maxMonthCount = Math.max(...months.map((month) => month.count), 1)

export default function HeroSection() {
  return (
    <section id="home" className="landing-hero relative isolate overflow-hidden bg-mist text-navy">
      <div className="landing-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <Wrap className="relative !py-14 sm:!py-20 lg:!py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/75 px-3.5 py-2 text-xs font-semibold tracking-wide text-teal-dark shadow-sm">
              <Activity size={14} /> Civic intelligence for public services
            </p>
            <h1 className="landing-hero-title text-5xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl lg:text-[clamp(4rem,6.6vw,6.25rem)]">
              The issue isn’t the ticket.<br />
              <span className="landing-hero-emphasis">It’s the pattern.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
              CIVIQ connects recurring civic complaints, surfaces the evidence behind them, and helps teams focus on prevention—not just the next closure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Cta>Explore the demo <ArrowRight size={16} /></Cta>
              <Cta href="#how" ghost>Follow the story</Cta>
            </div>
            <p className="mt-6 flex items-center gap-2 text-xs font-medium text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              Synthetic sample records · No live government connection
            </p>
          </div>

          <Reveal delay={90} className="relative mx-auto w-full max-w-[42rem]">
            <div className="landing-preview-orbit absolute -inset-x-10 -inset-y-12 -z-10 rounded-[3rem]" aria-hidden="true" />
            <div className="landing-preview-window overflow-hidden rounded-[1.65rem] border border-line/80 bg-white shadow-2xl shadow-navy/10">
              <div className="flex items-center justify-between gap-3 border-b border-line bg-[#fbfbf8] px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-teal text-white"><Activity size={16} /></span>
                  <div><p className="text-xs font-bold tracking-wide text-navy">CIVIQ Intelligence</p><p className="mt-0.5 text-[10px] text-secondary">Bhopal · sample workspace</p></div>
                </div>
                <span className="rounded-full bg-amber-tint px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-amber-dark">Demo</span>
              </div>

              <div className="p-4 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[.16em] text-teal">Recurring issue · {cluster.id}</p>
                    <h2 className="mt-1 text-lg font-bold tracking-tight text-navy sm:text-xl">{cluster.title}</h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-secondary"><MapPin size={12} />{cluster.locality} · {cluster.area}</p>
                  </div>
                  <span className="rounded-full bg-risk-tint px-2.5 py-1 text-[10px] font-bold text-risk-dark">{cluster.priority} priority</span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    ['Reports', cluster.count, ''],
                    ['Open now', cluster.openCount, ''],
                    ['Repeat rate', cluster.recurrence, '%'],
                  ].map(([label, value, suffix]) => (
                    <div key={label} className="rounded-xl bg-mist px-3 py-3.5">
                      <p className="text-xl font-bold tracking-tight text-navy sm:text-2xl"><AnimatedNumber value={value} suffix={suffix} /></p>
                      <p className="mt-1 text-[10px] font-medium text-secondary">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 rounded-2xl border border-line p-4 sm:grid-cols-[1fr_.85fr] sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2"><p className="text-xs font-bold text-navy">Reports over time</p><span className="text-[9px] text-secondary">From grouped records</span></div>
                    <div className="mt-4 flex h-24 items-end gap-3" role="img" aria-label={`Monthly reports: ${months.map(({ label, count }) => `${label} ${count}`).join(', ')}`}>
                      {months.map(({ label, count }) => (
                        <div key={label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                          <span className="text-[9px] font-semibold text-secondary">{count}</span>
                          <span className={`w-full rounded-t-md ${label === 'Nov' ? 'bg-teal' : 'bg-teal-light/65'} transition-[height] duration-700`} style={{ height: `${Math.max(7, (count / maxMonthCount) * 70)}%` }} />
                          <span className="text-[9px] text-secondary">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between rounded-xl bg-[#f7f7f1] p-3.5">
                    <div><p className="text-[10px] font-bold uppercase tracking-wider text-teal">Why it matters</p><p className="mt-2 text-xs leading-relaxed text-navy">{cluster.why}</p></div>
                    <Link to={`/dashboard/root-cause?c=${cluster.id}`} className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold text-teal-dark hover:underline">Inspect evidence <ArrowUpRight size={13} /></Link>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 text-[10px] text-secondary">
                  <span>{records.length} records · recurrence within 30 days</span>
                  <span>{records.filter((record) => record.status === 'Resolved').length} closed</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Wrap>
    </section>
  )
}
