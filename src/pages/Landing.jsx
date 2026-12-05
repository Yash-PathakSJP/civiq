import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { clusters, complaints, trend } from '../data/demo.js'

const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const INK = '#0A1622', T = '#2A9DB0', A = '#D99532', X = '#C84B4B'
const PC = { High: X, Medium: A, Low: T }

function R({ as: Tag = 'div', d = 0, className = '', children, ...p }) {
  const ref = useRef(null), [on, setOn] = useState(reduce)
  useEffect(() => {
    if (reduce) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '-6% 0px -6% 0px' })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return <Tag ref={ref} style={{ transitionDelay: on ? d + 'ms' : '0ms' }} className={`rv ${on ? 'in' : ''} ${className}`} {...p}>{children}</Tag>
}

function N({ to, suffix = '' }) {
  const ref = useRef(null), [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (reduce) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect(); const t0 = performance.now()
      const f = (t) => { const k = Math.min(1, (t - t0) / 1300); setV(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(f) }
      requestAnimationFrame(f)
    })
    io.observe(ref.current); return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{v}{suffix}</span>
}

function Logo() {
  return <span className="flex items-center gap-2 font-display text-lg font-extrabold tracking-wide text-white">
    <svg width="26" height="22" viewBox="0 0 26 22"><rect y="12" width="6" height="10" rx="1.5" fill={T} /><rect x="9" y="6" width="6" height="16" rx="1.5" fill={T} /><rect x="18" width="6" height="22" rx="1.5" fill={A} /></svg>CIVIQ</span>
}

function Nav() {
  const [s, setS] = useState(false), [o, setO] = useState(false)
  useEffect(() => { const f = () => setS(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  const L = [['Problem', '#problem'], ['Approach', '#approach'], ['Explore', '#explore'], ['In action', '#action'], ['Platform', '#platform']]
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${s || o ? 'bg-[#0A1622]/85 backdrop-blur-md' : ''}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link to="/" aria-label="CIVIQ home"><Logo /></Link>
        <nav className="hidden gap-8 text-sm text-slate-300 lg:flex">{L.map(([t, h]) => <a key={h} href={h} className="transition hover:text-white">{t}</a>)}</nav>
        <div className="flex items-center gap-3">
          <Link to="/demo" className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#0A1622] transition hover:bg-amber sm:block">Explore CIVIQ</Link>
          <button onClick={() => setO(!o)} aria-expanded={o} className="rounded-full border border-white/25 px-4 py-2 text-sm text-white lg:hidden">{o ? 'Close' : 'Menu'}</button>
        </div>
      </div>
      {o && <div className="space-y-1 px-5 pb-5 lg:hidden">{L.map(([t, h]) => <a key={h} href={h} onClick={() => setO(false)} className="block py-2 text-lg text-white">{t}</a>)}
        <Link to="/demo" className="mt-3 block rounded-full bg-white py-3 text-center font-semibold text-[#0A1622]">Explore CIVIQ</Link></div>}
    </header>
  )
}

function CityMap({ className = '' }) {
  const [a, setA] = useState(0), [hold, setHold] = useState(false)
  useEffect(() => { if (hold || reduce) return; const t = setInterval(() => setA((x) => (x + 1) % clusters.length), 3200); return () => clearInterval(t) }, [hold])
  const c = clusters[a]
  return (
    <div className={className} onMouseLeave={() => setHold(false)}>
      <svg viewBox="0 0 380 230" className="w-full" role="img" aria-label="Map of complaint clusters by locality">
        <g stroke="#fff" strokeOpacity=".08">{[...Array(8)].map((_, i) => <path key={'h' + i} d={`M0 ${20 + i * 28}H380`} />)}{[...Array(12)].map((_, i) => <path key={'v' + i} d={`M${20 + i * 32} 0V230`} />)}</g>
        <path d="M0 150C90 120 140 190 230 150S340 110 380 130" fill="none" stroke={T} strokeOpacity=".25" strokeWidth="10" />
        <polyline points={clusters.map((k) => k.pos.join(',')).join(' ')} fill="none" stroke="#9fe0ea" strokeOpacity=".55" className="dash-a" />
        {clusters.map((k, i) => (
          <g key={k.id} transform={`translate(${k.pos[0]} ${k.pos[1]})`} className="cursor-pointer" onMouseEnter={() => { setA(i); setHold(true) }} onClick={() => setA(i)}>
            {i === a && <circle r="10" fill="none" stroke={PC[k.priority]} strokeWidth="2"><animate attributeName="r" values="8;30" dur="2s" repeatCount="indefinite" /><animate attributeName="opacity" values=".9;0" dur="2s" repeatCount="indefinite" /></circle>}
            <circle r="16" fill="transparent" /><circle r={i === a ? 8 : 6} fill={PC[k.priority]} stroke={INK} strokeWidth="2.5" />
          </g>
        ))}
      </svg>
      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
        <p className="font-display font-semibold text-white">{c.title}</p>
        <p>{c.locality}, {c.area} · {c.count} complaints · {c.recurrence == null ? 'none closed yet' : c.recurrence + '% returned within 30 days of closure'}</p>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0A1622] pt-24 pb-16">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-teal/25 blur-[120px]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <R><p className="mb-6 text-xs font-semibold uppercase tracking-[.25em] text-amber">Civic intelligence platform</p></R>
          <R d={80}><h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl">Every complaint tells a story. CIVIQ finds the <span className="font-serif-i text-amber">pattern.</span></h1></R>
          <R d={160}><p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">An intelligent approach to understanding recurring civic problems, discovering locality-level patterns and helping decision-makers act on their root causes.</p></R>
          <R d={240} className="mt-9 flex flex-wrap gap-3">
            <Link to="/demo" className="group inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 font-semibold text-[#0A1622] transition hover:bg-white">Explore CIVIQ <ArrowRight size={18} className="transition group-hover:translate-x-1" /></Link>
            <a href="#action" className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">See How It Works</a>
          </R>
        </div>
        <R d={200}><div style={{ transform: 'translate3d(0,calc(var(--sy,0)*-0.06px),0)' }}><CityMap /></div></R>
      </div>
    </section>
  )
}

const c101 = complaints.filter((c) => c.clusterId === 'C-101')
const PSTEPS = [['A complaint is reported', 'One resident flags a blocked drain.'], ['Similar complaints appear', 'Others describe the same issue nearby.'], ['The same locality reports it again', 'Weeks later, it is back.'], ['Individual complaints get closed', 'Each ticket is marked resolved.'], ['The underlying issue continues', 'The cause was never addressed.']]
function Problem() {
  return (
    <section id="problem" className="bg-[#F2EEE5] py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <R><h2 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0A1622] md:text-6xl">Closing a complaint doesn’t always <span className="font-serif-i text-risk">solve the problem.</span></h2></R>
        <R d={100}><p className="mt-6 max-w-2xl text-lg text-slate-600">A ticket can be closed while the cause stays. Looking at complaints one by one hides the pattern between them.</p></R>
        <ol className="mt-16 grid gap-8 md:grid-cols-5">
          {PSTEPS.map(([t, s], i) => (
            <R as="li" key={t} d={i * 120} className="border-t-2 border-[#0A1622]/80 pt-4">
              <span className="font-serif-i text-3xl text-amber">0{i + 1}</span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0A1622]">{t}</h3><p className="mt-1 text-sm text-slate-600">{s}</p>
            </R>
          ))}
        </ol>
        <R className="mt-16 rounded-3xl bg-[#0A1622] p-6 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">Demo data · Shastri Nagar drainage · {c101.length} complaints</p>
          <div className="mt-8 overflow-x-auto no-sb"><div className="flex min-w-[640px] items-start justify-between">
            {c101.map((c, i) => (
              <R key={c.id} d={i * 110} className="relative flex flex-1 flex-col items-center">
                {i > 0 && <span className="absolute right-1/2 top-4 h-px w-full bg-white/20" />}
                <span className={`relative z-10 grid h-8 w-8 place-items-center rounded-full ${c.status === 'Open' ? 'bg-risk' : 'bg-teal'}`}>{c.status === 'Open' ? <span className="h-2 w-2 rounded-full bg-white" /> : <Check size={16} className="text-white" />}</span>
                <span className="mt-3 text-xs text-slate-400">{c.date.slice(5)}</span>
              </R>
            ))}
          </div></div>
          <p className="mt-8 max-w-2xl text-slate-300">Teal: marked resolved. Red: still open. In this sample cluster, every resolved complaint was followed by a similar one within 30 days.</p>
        </R>
      </div>
    </section>
  )
}

const AP = [['Individual complaints', `${complaints.length} records in the demo data.`], ['Complaint clusters', `Grouped into ${clusters.length} recurring-issue clusters.`], ['Recurrence patterns', 'Spot which closed complaints came back.'], ['Locality hotspots', `${new Set(clusters.map((c) => c.locality)).size} localities in the sample.`], ['Root-cause insights', 'Possible reasons, shown with evidence.'], ['Recommended interventions', 'Suggested investigations and actions.']]
function Approach() {
  return (
    <section id="approach" className="bg-[#0A1622] py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <R><h2 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">From scattered complaints to <span className="font-serif-i text-amber">connected intelligence.</span></h2></R>
        <R d={100}><p className="mt-6 max-w-2xl text-lg text-slate-300">CIVIQ looks for the patterns hidden inside complaint data, then walks from raw records to something an officer can act on.</p></R>
        <ol className="mt-16 space-y-6">
          {AP.map(([t, s], i) => (
            <R as="li" key={t} d={60} style={{ '--i': i }} className="flex items-baseline gap-5 border-l border-white/20 pl-6 lg:ml-[calc(var(--i)*7%)]">
              <span className="font-serif-i text-5xl text-amber md:text-7xl">0{i + 1}</span>
              <div><h3 className="font-display text-xl font-bold text-white md:text-3xl">{t}</h3><p className="mt-1 text-slate-400">{s}</p></div>
            </R>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Viz({ k, dark }) {
  const f = dark ? '#fff' : INK
  const v = [
    <>{[[30, 30], [48, 22], [40, 48], [110, 70], [126, 60], [118, 90], [170, 30], [184, 44], [160, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={i < 3 ? A : i < 6 ? T : X} />)}{[[40, 34], [118, 73], [171, 41]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="26" fill="none" stroke={f} strokeOpacity=".4" strokeDasharray="3 4" />)}</>,
    <>{[30, 45, 38, 62, 50, 78, 70].map((h, i) => <rect key={i} x={14 + i * 26} y={110 - h} width="16" height={h} rx="3" fill={i > 4 ? A : T} />)}<path d="M20 22C60 -4 150 -4 180 26" fill="none" stroke={f} strokeOpacity=".5" strokeDasharray="3 4" /><path d="M174 18l8 9-12 3" fill="none" stroke={f} strokeOpacity=".7" /></>,
    <>{[[50, 40, 34, .5], [120, 70, 46, .75], [160, 30, 24, .4], [80, 95, 20, .35]].map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill={X} fillOpacity={o * .7} />)}<g stroke={f} strokeOpacity=".15">{[30, 60, 90].map((y) => <path key={y} d={`M0 ${y}H200`} />)}{[50, 100, 150].map((x) => <path key={x} d={`M${x} 0V120`} />)}</g></>,
    <><g stroke={f} strokeOpacity=".4" fill="none"><path d="M24 60C60 60 60 25 100 25M24 60H100M24 60C60 60 60 95 100 95M100 25H170M100 60H150M100 95H160" /></g><circle cx="24" cy="60" r="9" fill={f} /><circle cx="100" cy="25" r="7" fill={T} /><circle cx="100" cy="60" r="7" fill={A} /><circle cx="100" cy="95" r="7" fill={T} /><circle cx="170" cy="25" r="5" fill={A} /></>,
    <>{[['High', 150, X], ['Medium', 105, A], ['Low', 60, T]].map(([l, w, c], i) => <g key={l}><rect x="14" y={20 + i * 34} width={w} height="18" rx="9" fill={c} /><text x={w + 22} y={33 + i * 34} fontSize="11" fill={f} fillOpacity=".7">{l}</text></g>)}</>,
    <><polyline points="10,30 40,24 70,34 100,20 120,60 150,84 190,92" fill="none" stroke={T} strokeWidth="3" strokeLinejoin="round" /><path d="M105 8V112" stroke={A} strokeDasharray="4 4" /><text x="110" y="18" fontSize="10" fill={A}>action</text></>,
  ]
  return <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden="true">{v[k]}</svg>
}

const CAP = [['Complaint Intelligence', 'Organise and understand similar complaints.'], ['Recurrence Detection', 'Identify problems that repeatedly emerge.'], ['Hotspot Intelligence', 'Understand where issues are concentrated.'], ['Root-Cause Analysis', 'Explore possible reasons behind recurring complaints.'], ['Priority Intelligence', 'Highlight issues requiring attention.'], ['Intervention Tracking', 'Monitor whether suggested actions are followed by reduced recurrence.']]
function Explore() {
  const ref = useRef(null), drag = useRef(null), [p, setP] = useState(0)
  const onScroll = () => { const e = ref.current; setP(e.scrollLeft / (e.scrollWidth - e.clientWidth || 1)) }
  const down = (e) => { if (e.pointerType !== 'mouse') return; drag.current = { x: e.clientX, l: ref.current.scrollLeft }; ref.current.style.scrollSnapType = 'none' }
  const move = (e) => { if (drag.current) ref.current.scrollLeft = drag.current.l - (e.clientX - drag.current.x) }
  const up = () => { drag.current = null; if (ref.current) ref.current.style.scrollSnapType = '' }
  return (
    <section id="explore" className="bg-[#F2EEE5] py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <R><p className="text-xs font-semibold uppercase tracking-[.25em] text-teal">Explore the intelligence</p><h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0A1622] md:text-6xl">Six ways CIVIQ reads the <span className="font-serif-i text-teal">pattern.</span></h2></R>
      </div>
      <div ref={ref} onScroll={onScroll} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} className="no-sb mt-14 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 active:cursor-grabbing md:px-10">
        {CAP.map(([t, s], i) => (
          <article key={t} className={`w-[82vw] shrink-0 snap-start select-none overflow-hidden rounded-[2rem] sm:w-[400px] ${i % 2 ? 'bg-white' : 'bg-[#0A1622]'}`}>
            <div className={`h-52 p-6 ${i % 2 ? 'bg-[#E7E1D3]' : 'bg-[#10263A]'}`}><Viz k={i} dark={i % 2 === 0} /></div>
            <div className="p-7"><span className="font-serif-i text-2xl text-amber">0{i + 1}</span>
              <h3 className={`mt-1 font-display text-2xl font-bold ${i % 2 ? 'text-[#0A1622]' : 'text-white'}`}>{t}</h3>
              <p className={`mt-2 ${i % 2 ? 'text-slate-600' : 'text-slate-300'}`}>{s}</p></div>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-7xl px-5 md:px-10"><div className="h-0.5 w-full bg-[#0A1622]/10"><div className="h-full bg-[#0A1622]" style={{ width: 20 + p * 80 + '%' }} /></div><p className="mt-3 text-xs text-slate-500">Drag or swipe to explore</p></div>
    </section>
  )
}

const STEPS = [
  ['Complaint clustering', 'Similar complaints are grouped together.', `${complaints.length} complaints grouped into ${clusters.length} clusters in the demo data.`],
  ['Recurrence detection', 'Repeated complaints and emerging patterns become visible.', `In cluster C-101, ${clusters[0].recurrence}% of closed complaints were followed by a similar one within 30 days.`],
  ['Hotspot identification', 'Localities with recurring issues are highlighted.', clusters.map((c) => c.locality).join(' · ')],
  ['Root-cause intelligence', 'Potential explanations are presented alongside supporting evidence.', 'Explanations are possibilities for officers to verify, not conclusions.'],
  ['Recommended interventions', 'Decision-makers can explore suggested investigations and actions.', 'Review suggestions and assign them to a team in the Action Centre.'],
  ['Intervention monitoring', 'The platform helps track whether the problem continues to recur.', 'The Intervention Tracker compares complaints before and after an action.'],
]
function Action() {
  const box = useRef(null), bar = useRef(null), [i, setI] = useState(0)
  useEffect(() => {
    const f = () => { const r = box.current.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); bar.current.style.transform = `scaleX(${p})`; setI(Math.min(5, Math.floor(p * 6))) }
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  const go = (n) => { const r = box.current.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + ((n + .5) / 6) * (r.height - innerHeight), behavior: reduce ? 'auto' : 'smooth' }) }
  const [t, s, cap] = STEPS[i]
  return (
    <section id="action" ref={box} style={{ height: '560vh' }} className="bg-[#0A1622]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-5 pt-16 md:px-12">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-amber">CIVIQ in action</p>
            <div key={i} className="fadein">
              <p className="font-serif-i text-7xl leading-none text-amber md:text-[9rem]">0{i + 1}</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white md:text-5xl">{t}</h2>
              <p className="mt-3 max-w-md text-slate-300 md:text-lg">{s}</p>
              <p className="mt-4 max-w-md rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">{cap}</p>
            </div>
          </div>
          <div key={'v' + i} className="fadein mx-auto h-[28vh] w-full max-w-xl rounded-[2rem] border border-white/10 bg-[#10263A] p-6 md:h-[46vh] md:p-10"><Viz k={i} dark /></div>
        </div>
        <div className="mx-auto mt-6 flex w-full max-w-7xl flex-wrap gap-2">
          {STEPS.map(([n], j) => <button key={n} onClick={() => go(j)} aria-label={n} aria-current={i === j} className={`h-9 min-w-9 rounded-full border px-3 text-xs font-semibold transition ${i === j ? 'border-amber bg-amber text-[#0A1622]' : 'border-white/25 text-white hover:bg-white/10'}`}>0{j + 1}</button>)}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10"><div ref={bar} className="h-full origin-left bg-amber" style={{ transform: 'scaleX(0)' }} /></div>
      </div>
    </section>
  )
}

function Platform() {
  const max = Math.max(...trend.map((x) => x.v))
  return (
    <section id="platform" className="overflow-hidden bg-[#F2EEE5] py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <R><p className="text-xs font-semibold uppercase tracking-[.25em] text-teal">Product showcase</p><h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0A1622] md:text-6xl">The CIVIQ dashboard, <span className="font-serif-i text-teal">built to read patterns.</span></h2></R>
        <R d={100} className="mt-14">
          <div className="rounded-[1.75rem] bg-[#0A1622] p-3 shadow-2xl md:p-4" style={{ transform: 'translate3d(0,calc(var(--sy,0)*0px),0)' }}>
            <div className="mb-3 flex gap-1.5 px-2"><i className="h-2.5 w-2.5 rounded-full bg-risk" /><i className="h-2.5 w-2.5 rounded-full bg-amber" /><i className="h-2.5 w-2.5 rounded-full bg-teal" /></div>
            <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
              <div className="rounded-2xl bg-[#10263A] p-4"><p className="mb-2 text-xs uppercase tracking-widest text-slate-400">Hotspot map</p><CityMap /></div>
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-3">{[['Complaints', complaints.length], ['Clusters', clusters.length], ['Localities', new Set(clusters.map((c) => c.locality)).size]].map(([l, n]) => <div key={l} className="rounded-2xl bg-[#10263A] p-4"><p className="font-display text-3xl font-extrabold text-white"><N to={n} /></p><p className="text-xs text-slate-400">{l}</p></div>)}</div>
                <div className="rounded-2xl bg-[#10263A] p-4"><p className="text-xs uppercase tracking-widest text-slate-400">Monthly trend (sample)</p>
                  <div className="mt-4 flex h-28 items-end gap-1.5">{trend.map((x, j) => <div key={x.m} title={x.m + ': ' + x.v} className="flex-1 rounded-t" style={{ height: (x.v / max) * 100 + '%', background: j > 8 ? A : T }} />)}</div></div>
                <div className="rounded-2xl bg-[#10263A] p-4 text-sm text-slate-300">{clusters.slice(0, 3).map((c) => <p key={c.id} className="flex justify-between border-b border-white/10 py-2 last:border-0"><span>{c.title}</span><span style={{ color: PC[c.priority] }}>{c.priority}</span></p>)}</div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500">Composition built from the app’s demo data. Illustrative sample data, not real government records.</p>
          <Link to="/demo" className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0A1622] underline decoration-amber decoration-2 underline-offset-8">Open the live demo <ArrowUpRight size={18} /></Link>
        </R>
      </div>
    </section>
  )
}

const WHY = ['Understand recurring issues instead of viewing complaints individually.', 'Identify areas requiring investigation.', 'Support evidence-based prioritisation.', 'Track patterns over time.', 'Make civic decision-making more informed.']
function Why() {
  return (
    <section className="bg-[#0E3A45] py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <R><h2 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">Move beyond complaint closure. Focus on <span className="font-serif-i text-amber">lasting solutions.</span></h2></R>
        <ul className="mt-14 divide-y divide-white/15 border-y border-white/15">
          {WHY.map((w, i) => <R as="li" key={w} d={i * 70} className="group flex items-baseline gap-6 py-6"><span className="font-serif-i text-2xl text-amber">0{i + 1}</span><span className="text-xl text-slate-100 transition group-hover:translate-x-2 md:text-3xl">{w}</span></R>)}
        </ul>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="bg-[#0A1622] pt-28 md:pt-44">
      <div className="mx-auto max-w-7xl px-5 text-center md:px-10">
        <R><h2 className="mx-auto max-w-5xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl">Better understanding is the first step towards <span className="font-serif-i text-amber">better cities.</span></h2></R>
        <R d={100}><p className="mx-auto mt-6 max-w-xl text-lg text-slate-300">Connect the patterns. Understand the causes. Make more informed civic decisions.</p></R>
        <R d={200}><Link to="/demo" className="group mt-10 inline-flex items-center gap-2 rounded-full bg-amber px-9 py-4 text-lg font-semibold text-[#0A1622] transition hover:bg-white">Explore the CIVIQ Platform <ArrowRight className="transition group-hover:translate-x-1" /></Link></R>
      </div>
      <footer className="mx-auto mt-28 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-5 py-8 text-sm text-slate-400 md:flex-row md:px-10">
        <Logo /><p>Prototype with illustrative sample data. Not real government records.</p><a href="#top" className="hover:text-white">Back to top</a>
      </footer>
    </section>
  )
}

export default function Landing() {
  useEffect(() => {
    if (reduce) return
    let r; const f = () => { cancelAnimationFrame(r); r = requestAnimationFrame(() => document.documentElement.style.setProperty('--sy', scrollY)) }
    addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  return <div id="top" className="overflow-x-clip"><Nav /><main><Hero /><Problem /><Approach /><Explore /><Action /><Platform /><Why /></main><Closing /></div>
}
