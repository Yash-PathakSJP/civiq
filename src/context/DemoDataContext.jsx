import { createContext, useContext, useMemo, useState } from 'react'
import { complaints, clusters, actions0, ivs } from '../data/demo.js'
const Ctx = createContext()
export const useDemo = () => useContext(Ctx)
export function DemoProvider({ children }) {
  const [actions, setActions] = useState(actions0)
  const [q, setQ] = useState('')
  const [loc, setLoc] = useState('Bhopal (all)')
  const upd = (id, patch) => setActions((a) => a.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const interventions = useMemo(() => ivs.map((iv) => {
    const a = actions.find((x) => x.id === iv.actionId)
    const cs = complaints.filter((c) => c.clusterId === iv.clusterId)
    const before = cs.filter((c) => c.date < iv.date).length, after = cs.length - before
    const outcome = a.status !== 'Completed' ? 'Under follow-up' : after <= before * 0.5 ? 'Reduced' : after >= before * 0.8 ? 'Recurring' : 'Under follow-up'
    return { ...iv, action: a, status: a.status, before, after, outcome, cluster: clusters.find((c) => c.id === iv.clusterId) }
  }), [actions])
  const t = q.trim().toLowerCase(), okLoc = (l) => loc === 'Bhopal (all)' || l === loc
  const visK = (rows) => rows.filter((c) => okLoc(c.locality) && (!t || `${c.title} ${c.locality} ${c.category} ${c.area}`.toLowerCase().includes(t)))
  const visC = (rows) => rows.filter((c) => okLoc(c.locality) && (!t || `${c.id} ${c.description} ${c.locality} ${c.category}`.toLowerCase().includes(t)))
  return <Ctx.Provider value={{ actions, upd, reset: () => setActions(actions0), q, setQ, loc, setLoc, interventions, visK, visC, clusters, complaints }}>{children}</Ctx.Provider>
}
