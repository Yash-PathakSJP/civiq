import { useState } from 'react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { PageHead, Table, Badge, Sel, Modal } from '../../components/dashboard/kit.jsx'
export default function DataExplorer() {
  const { complaints, visC } = useDemo(), [loc, setLoc] = useState('All'), [cat, setCat] = useState('All'), [src, setSrc] = useState('All'), [ver, setVer] = useState('All'), [sel, setSel] = useState(null)
  const u = (k) => ['All', ...new Set(complaints.map((c) => c[k]))]
  const rows = visC(complaints).filter((c) => (loc === 'All' || c.locality === loc) && (cat === 'All' || c.category === cat) && (src === 'All' || c.source === src) && (ver === 'All' || c.verification === ver))
  return (
    <div className="space-y-6">
      <PageHead title="All complaints" desc="Every individual complaint behind the problem groups. Use this to check the evidence." />
      <p className="text-sm text-slate-500">{rows.length} matching records · Use the top search bar for keywords. All records are synthetic sample data.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Sel label="Locality" value={loc} onChange={setLoc} options={u('locality')} /><Sel label="Category" value={cat} onChange={setCat} options={u('category')} /><Sel label="Source" value={src} onChange={setSrc} options={u('source')} /><Sel label="Verification" value={ver} onChange={setVer} options={u('verification')} /></div>
      <Table rows={rows} onRow={setSel} rowActionText="View" rowActionLabel="View complaint" cols={[
        ['ID', (c) => c.id, (c) => c.id],
        ['Issue', (c) => c.issue, (c) => c.issue],
        ['Description', (c) => c.description, (c) => c.description],
        ['Locality', (c) => c.locality, (c) => c.locality],
        ['Category', (c) => c.category, (c) => c.category],
        ['Reported', (c) => c.date, (c) => c.date],
        ['Source', (c) => c.source, (c) => c.source],
        ['Verification', (c) => <Badge>{c.verification}</Badge>, (c) => c.verification],
      ]} />
      {sel && <Modal title={sel.id} onClose={() => setSel(null)}><dl className="space-y-2 text-sm">{[['Issue', sel.issue], ['Description', sel.description], ['Locality', sel.locality], ['Category', sel.category], ['Reported', sel.date], ['Status', sel.status], ['Cluster', sel.clusterId], ['Source', sel.source], ['Verification', sel.verification], ['Data type', 'Synthetic Demo Data']].map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-28 font-medium text-slate-500">{k}</dt><dd>{v}</dd></div>)}</dl></Modal>}
    </div>
  )
}
