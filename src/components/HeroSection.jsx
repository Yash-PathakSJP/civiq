import { ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { clusters, complaints } from '../data/demo.js'
import CityIllustration from './illustrations/CityIllustration.jsx'
import { Cta, Wrap } from './ui.jsx'
import Reveal from './Reveal.jsx'

export default function HeroSection() {
  const cluster = clusters.find((item) => item.id === 'C-101')
  const records = complaints.filter((item) => item.clusterId === 'C-101')
  const resolved = records.filter((item) => item.status === 'Resolved').length
  const recurrence = cluster?.recurrence

  return (
    <div id="home" className="scroll-mt-20 relative isolate overflow-hidden bg-navy-dark text-white">
      <div className="hero-mesh absolute inset-0 -z-20" />
      <div className="hero-dots absolute inset-0 -z-10 opacity-60" />
      <Wrap className="relative !py-14 sm:!py-20 lg:!py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-10">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-3.5 py-2 text-xs font-semibold tracking-wide text-cyan-100 backdrop-blur">
              <Sparkles size={14} /> Civic intelligence for public services
            </p>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-display">
              Understand the issue behind every complaint.
            </h1>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-slate-300 sm:text-lg">
              CIVIQ connects recurring civic issues, surfaces evidence-backed patterns, and helps teams focus on prevention—not just the next ticket.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Cta>Explore Dashboard <ArrowRight size={16} /></Cta>
              <Cta href="#how" ghost light>See how it works</Cta>
            </div>
            <p className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-light" />
              Demo environment · Synthetic sample data
            </p>
          </div>

          <Reveal delay={90} className="relative mx-auto w-full max-w-[36rem]">
            <CityIllustration className="pointer-events-none absolute -inset-x-16 -top-20 -z-10 h-[125%] w-[calc(100%+8rem)] text-cyan-100/35" />
            <div className="absolute -inset-5 -z-20 rounded-[2rem] bg-teal/20 blur-2xl" />
            <div className="rounded-card border border-white/70 bg-white p-4 text-slate-700 shadow-card sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.15em] text-teal">Sample problem group</p>
                  <h2 className="mt-1 text-base font-bold text-navy sm:text-lg">{cluster?.title}</h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={13} /> {cluster?.locality} · {cluster?.area}
                  </p>
                </div>
                <span className="rounded-full bg-risk/10 px-3 py-1.5 text-xs font-bold text-risk-dark">{cluster?.priority} priority</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  [cluster?.count ?? 0, 'Complaints'],
                  [resolved, 'Resolved'],
                  [recurrence == null ? '—' : `${recurrence}%`, 'Repeat rate'],
                ].map(([value, label]) => (
                  <div key={label} className="min-w-0 rounded-xl bg-mist px-2 py-3 text-center sm:px-3">
                    <p className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">{value}</p>
                    <p className="mt-1 text-[10px] font-medium leading-tight text-slate-500 sm:text-xs">{label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-slate-100 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-navy">Complaint status</p>
                  <p className="text-[10px] text-slate-500">{records.length} records</p>
                </div>
                <div className="mt-3 flex gap-1" role="img" aria-label={`${resolved} resolved and ${records.length - resolved} open complaints`}>
                  {records.map((item) => <span key={item.id} className={`h-2 flex-1 rounded-full ${item.status === 'Resolved' ? 'bg-teal' : 'bg-amber'}`} />)}
                </div>
                <div className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] text-slate-500">
                  <span><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-teal" />Resolved</span>
                  <span><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-amber" />Open</span>
                  <span>Recurrence within 30 days</span>
                </div>
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-slate-500">Illustrative analysis only. Findings require human verification.</p>
            </div>
          </Reveal>
        </div>
      </Wrap>
    </div>
  )
}
