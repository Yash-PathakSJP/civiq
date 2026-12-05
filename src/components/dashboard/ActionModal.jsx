import { useState } from 'react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { teams } from '../../data/demo.js'
import { Modal, Badge, Btn, Note } from './kit.jsx'
export default function ActionModal({ id, onClose }) {
  const { actions, upd, clusters } = useDemo(), [note, setNote] = useState('')
  const a = actions.find((x) => x.id === id), c = clusters.find((x) => x.id === a.clusterId)
  return (
    <Modal title={`${a.id}: ${a.title}`} onClose={onClose}>
      <div className="space-y-3 text-sm">
        <div className="flex flex-wrap gap-2"><Badge>{a.status}</Badge><Badge>{c.priority}</Badge></div>
        <p><b>Issue:</b> {c.title}, {c.locality} ({c.count} complaints)</p><p><b>Why recommended:</b> {a.reason}</p><p><b>Suggested team:</b> {a.dept}</p>
        <label className="block"><span className="font-medium">Assign to (demo)</span><select value={a.assignee} onChange={(e) => upd(a.id, { assignee: e.target.value, status: a.status === 'Pending' && e.target.value !== 'Unassigned' ? 'In Progress' : a.status })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">{teams.map((t) => <option key={t}>{t}</option>)}</select></label>
        <div className="flex flex-wrap gap-2">{['Pending', 'In Progress', 'Completed'].map((s) => <Btn key={s} ghost={a.status !== s} onClick={() => upd(a.id, { status: s })}>{s}</Btn>)}</div>
        <div><span className="font-medium">Notes</span>{a.notes.map((n, i) => <p key={i} className="mt-1 rounded bg-mist px-2 py-1">{n}</p>)}
          <div className="mt-2 flex gap-2"><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a demo note" className="flex-1 rounded-lg border border-slate-300 px-3 py-2" /><Btn onClick={() => { if (note.trim()) { upd(a.id, { notes: [...a.notes, note.trim()] }); setNote('') } }}>Add</Btn></div></div>
        <Note>Simulated action. Nothing is submitted to any government department.</Note>
      </div>
    </Modal>
  )
}
