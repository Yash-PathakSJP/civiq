import { Cta, Wrap } from './ui.jsx'
const bars = [30, 45, 38, 62, 80, 74, 92]
export default function HeroSection() {
  return (
    <div id="home" className="bg-gradient-to-br from-navy via-navy to-[#0f4a58] text-white">
      <Wrap className="!py-16 md:!py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold text-cyan-300">Civic intelligence for public services</p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Turning Public Grievances into Actionable Intelligence.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">CIVIQ finds recurring civic issues, suggests possible root causes for officers to verify, and helps prevent the same problem from coming back.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Cta>Explore Dashboard</Cta><Cta href="#how" ghost light>How It Works</Cta></div>
            <p className="mt-6 text-sm text-slate-400">From complaints to civic intelligence.</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white p-5 text-slate-700 shadow-2xl" aria-label="Illustrative dashboard preview">
            <div className="flex items-center justify-between"><p className="font-semibold text-navy">Drainage cluster, Ward 12</p><span className="rounded-full bg-risk/10 px-3 py-1 text-xs font-semibold text-risk">Repeat failure</span></div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[['42', 'Complaints'], ['38', 'Marked resolved'], ['7', 'Returned in 30 days']].map(([n, l]) => (
                <div key={l} className="rounded-lg bg-mist p-3"><p className="text-2xl font-bold text-navy">{n}</p><p className="text-xs text-slate-500">{l}</p></div>))}
            </div>
            <div className="mt-5 flex h-24 items-end gap-2" aria-hidden="true">{bars.map((h, i) => <div key={i} className={`flex-1 rounded-t ${i > 3 ? 'bg-amber' : 'bg-teal'}`} style={{ height: `${h}%` }} />)}</div>
            <p className="mt-3 text-xs text-slate-500">Illustrative sample data. Not real government records.</p>
          </div>
        </div>
      </Wrap>
    </div>
  )
}
