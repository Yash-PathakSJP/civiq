import { X } from 'lucide-react'
const T = { High: 'bg-risk/10 text-risk', Medium: 'bg-amber/15 text-[#8A5A0F]', Low: 'bg-teal/10 text-teal', Pending: 'bg-amber/15 text-[#8A5A0F]', 'In Progress': 'bg-teal/10 text-teal', Completed: 'bg-teal text-white', Open: 'bg-risk/10 text-risk', Resolved: 'bg-teal/10 text-teal', Reported: 'bg-amber/15 text-[#8A5A0F]', Corroborated: 'bg-teal/10 text-teal', 'Officially Verified': 'bg-navy text-white', Recurring: 'bg-risk/10 text-risk', Reduced: 'bg-teal text-white', 'Under follow-up': 'bg-amber/15 text-[#8A5A0F]' }
export const Badge = ({ children }) => <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${T[children] || 'bg-slate-100 text-slate-600'}`}>{children}</span>
export const Card = ({ className = '', children }) => <div className={`rounded-2xl border border-black/5 bg-white p-5 shadow-sm ${className}`}>{children}</div>
export const Stat = ({ icon: I, label, value, note, tone }) => (
  <Card><div className="flex items-start justify-between"><div><p className="font-display text-3xl font-extrabold text-navy">{value}</p><p className="mt-1 font-medium text-slate-700">{label}</p></div>
    <span className={`grid h-10 w-10 place-items-center rounded-lg ${tone === 'risk' ? 'bg-risk/10 text-risk' : tone === 'amber' ? 'bg-amber/15 text-[#8A5A0F]' : 'bg-teal/10 text-teal'}`}><I size={20} /></span></div>
    {note && <p className="mt-2 text-sm text-slate-500">{note}</p>}</Card>
)
export const PageHead = ({ title, desc }) => <div className="mb-8 border-b border-black/5 pb-6"><p className="mb-2 text-xs font-semibold uppercase tracking-[.2em] text-teal">CIVIQ · Dashboard</p><h1 className="text-2xl font-extrabold tracking-tight text-navy md:text-4xl">{title}</h1><p className="mt-1 max-w-3xl text-slate-600">{desc}</p></div>
export const H3 = ({ children, right }) => <div className="mb-3 flex items-center justify-between gap-3"><h3 className="text-lg font-semibold text-navy">{children}</h3>{right}</div>
export const Btn = ({ ghost, className = '', ...p }) => <button {...p} className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-navy ${ghost ? 'border border-navy/30 text-navy hover:bg-navy/5' : 'bg-amber text-navy hover:bg-navy hover:text-white'} ${className}`} />
export const Note = ({ children }) => <p className="rounded-lg border border-amber/40 bg-amber/10 px-3 py-2 text-sm text-[#8A5A0F]">{children}</p>
export const Empty = ({ children = 'No records match the current filters.' }) => <p className="rounded-lg bg-mist p-6 text-center text-slate-500">{children}</p>
export const Sel = ({ label, value, onChange, options }) => (
  <label className="text-sm text-slate-600"><span className="mb-1 block font-medium">{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800">{options.map((o) => <option key={o}>{o}</option>)}</select></label>
)
export const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-[60] grid place-items-center bg-navy/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
    <div className="max-h-[90vh] w-full max-w-xl fadein overflow-y-auto rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
      <div className="mb-4 flex items-start justify-between gap-4"><h2 className="text-xl font-bold text-navy">{title}</h2><button onClick={onClose} aria-label="Close"><X /></button></div>{children}</div>
  </div>
)
export const Brand = ({ dark }) => <span className={`flex items-center gap-2 font-display text-lg font-extrabold tracking-wide ${dark ? 'text-navy' : 'text-white'}`}><svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true"><rect y="12" width="6" height="10" rx="1.5" fill="#2A9DB0" /><rect x="9" y="6" width="6" height="16" rx="1.5" fill="#2A9DB0" /><rect x="18" width="6" height="22" rx="1.5" fill="#D99532" /></svg>CIVIQ</span>
export const Table = ({ cols, rows, onRow }) => rows.length === 0 ? <Empty /> : (<>
  <div className="hidden overflow-x-auto rounded-2xl border border-black/5 bg-white md:block"><table className="w-full text-left text-sm">
    <thead className="bg-mist text-slate-600"><tr>{cols.map(([h]) => <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r) => <tr key={r.id} onClick={() => onRow?.(r)} className={`border-t border-slate-100 ${onRow ? 'cursor-pointer hover:bg-mist' : ''}`}>{cols.map(([h, f]) => <td key={h} className="px-4 py-3 align-top">{f(r)}</td>)}</tr>)}</tbody></table></div>
  <ul className="space-y-3 md:hidden">{rows.map((r) => <li key={r.id} onClick={() => onRow?.(r)} className="space-y-2 rounded-2xl border border-black/5 bg-white p-4 text-sm">{cols.map(([h, f], i) => h ? <div key={i} className="flex justify-between gap-4"><span className="shrink-0 text-slate-500">{h}</span><span className="text-right">{f(r)}</span></div> : <div key={i}>{f(r)}</div>)}</li>)}</ul>
</>)
