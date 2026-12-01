import { useState } from 'react'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { teams } from '../../data/demo.js'
import { Modal, Badge, Btn, Note } from './kit.jsx'
export default function ActionModal({ id, onClose }) {
  const { actions, assignAction, setActionStatus, addActionNote, clusters } = useDemo()
  const [note, setNote] = useState('')
  const [noteError, setNoteError] = useState('')
  const a = actions.find((x) => x.id === id)
  const c = a && clusters.find((x) => x.id === a.clusterId)
  const submitNote = (event) => {
    event.preventDefault()
    if (!note.trim()) {
      setNoteError('Enter a note before adding it.')
      return
    }

    addActionNote(a.id, note)
    setNote('')
    setNoteError('')
  }

  if (!a || !c) {
    return (
      <Modal title="Action unavailable" onClose={onClose}>
        <p className="text-sm leading-relaxed text-secondary" role="alert">This demo action is no longer available.</p>
        <Btn className="mt-4" onClick={onClose}>Close</Btn>
      </Modal>
    )
  }

  return (
    <Modal title={`${a.id}: ${a.title}`} onClose={onClose}>
      <div className="space-y-5 text-sm">
        <section className="rounded-xl border border-line bg-mist p-4">
          <div className="flex flex-wrap gap-2"><Badge>{a.status}</Badge><Badge>{c.priority}</Badge></div>
          <dl className="mt-4 divide-y divide-line">
            <div className="grid gap-1 py-2 sm:grid-cols-[8rem_minmax(0,1fr)]"><dt className="text-xs font-semibold text-secondary">Problem group</dt><dd className="font-semibold text-navy">{c.title}, {c.locality} <span className="font-normal text-secondary">· {c.count} complaints</span></dd></div>
            <div className="grid gap-1 py-2 sm:grid-cols-[8rem_minmax(0,1fr)]"><dt className="text-xs font-semibold text-secondary">Why recommended</dt><dd className="leading-relaxed text-navy">{a.reason}</dd></div>
            <div className="grid gap-1 py-2 sm:grid-cols-[8rem_minmax(0,1fr)]"><dt className="text-xs font-semibold text-secondary">Suggested team</dt><dd className="font-medium text-navy">{a.dept}</dd></div>
          </dl>
        </section>

        <label className="block"><span className="text-xs font-semibold text-navy">Assign to (demo)</span><select value={a.assignee} onChange={(e) => assignAction(a.id, e.target.value)} className="mt-1.5 w-full border border-line bg-white px-3 py-2.5 text-sm text-navy">{teams.map((t) => <option key={t}>{t}</option>)}</select></label>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-navy">Update status</legend>
          <div className="flex flex-wrap gap-2">{['Pending', 'In Progress', 'Completed'].map((s) => <Btn key={s} ghost={a.status !== s} onClick={() => setActionStatus(a.id, s)}>{s}</Btn>)}</div>
        </fieldset>

        <section aria-label="Demo notes">
          <div className="mb-2 flex items-center justify-between gap-3"><h3 className="text-xs font-semibold text-navy">Notes</h3><span className="text-[11px] text-secondary">{a.notes.length} saved</span></div>
          <div className="space-y-2">{a.notes.map((n, i) => <p key={i} className="rounded-lg border border-line bg-white px-3 py-2 text-sm leading-relaxed text-secondary">{n}</p>)}</div>
          <form onSubmit={submitNote} className="mt-3">
            <div className="flex flex-col gap-2 sm:flex-row">
              <input value={note} onChange={(e) => { setNote(e.target.value); setNoteError('') }} placeholder="Add a demo note" aria-label="Add a demo note" aria-invalid={Boolean(noteError)} aria-describedby={noteError ? 'action-note-error' : undefined} required maxLength={500} className="min-w-0 flex-1 border border-line bg-white px-3 py-2.5 text-sm" />
              <Btn type="submit" className="w-full sm:w-auto">Add note</Btn>
            </div>
            {noteError && <p id="action-note-error" className="mt-2 text-xs font-medium text-risk-dark" role="alert">{noteError}</p>}
            <p className="mt-1 text-right text-[10px] text-secondary">{note.length}/500</p>
          </form>
        </section>
        <Note>Simulated action. Nothing is submitted to any government department.</Note>
      </div>
    </Modal>
  )
}
