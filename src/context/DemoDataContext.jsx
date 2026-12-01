import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { complaints, clusters, actions0, ivs } from '../data/demo.js'
import {
  appendActionNote,
  assignAction as assignActionToRecords,
  deriveInterventions,
  filterClusters,
  filterComplaints,
  getNextStep,
  setActionStatus as setActionStatusInRecords,
} from '../data/selectors.js'

const Ctx = createContext(null)

export function useDemo() {
  const context = useContext(Ctx)
  if (!context) throw new Error('useDemo must be used within a DemoProvider')
  return context
}

export function DemoProvider({ children }) {
  const [actions, setActions] = useState(actions0)
  const [q, setQ] = useState('')
  const [loc, setLoc] = useState('Bhopal (all)')
  const assignAction = useCallback((id, assignee) => {
    setActions((current) => assignActionToRecords(current, id, assignee))
  }, [])
  const setActionStatus = useCallback((id, status) => {
    setActions((current) => setActionStatusInRecords(current, id, status))
  }, [])
  const addActionNote = useCallback((id, note) => {
    setActions((current) => appendActionNote(current, id, note))
  }, [])
  const reset = useCallback(() => setActions(actions0), [])
  const stepFor = useCallback((clusterId) => getNextStep(actions, clusterId), [actions])
  const visK = useCallback((records) => filterClusters(records, q, loc), [q, loc])
  const visC = useCallback((records) => filterComplaints(records, q, loc), [q, loc])
  const interventions = useMemo(() => deriveInterventions({
    records: ivs,
    actions,
    complaints,
    clusters,
  }), [actions])
  const value = useMemo(() => ({
    actions,
    assignAction,
    setActionStatus,
    addActionNote,
    reset,
    q,
    setQ,
    loc,
    setLoc,
    interventions,
    stepFor,
    visK,
    visC,
    clusters,
    complaints,
  }), [actions, assignAction, setActionStatus, addActionNote, reset, q, loc, interventions, stepFor, visK, visC])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
