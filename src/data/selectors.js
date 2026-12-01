const DAY_MS = 24 * 60 * 60 * 1000
const ACTION_STATUSES = new Set(['Pending', 'In Progress', 'Completed'])

function containsTerm(values, term) {
  return !term || values.filter((value) => value != null).join(' ').toLowerCase().includes(term)
}

export function calculateRecurrenceRate(records, windowDays = 30) {
  const resolved = records.filter((record) => record.status === 'Resolved')
  if (resolved.length === 0) return null

  const recurring = resolved.filter((record) => records.some((candidate) => {
    if (candidate.date <= record.date) return false
    const daysBetween = (Date.parse(candidate.date) - Date.parse(record.date)) / DAY_MS
    return Number.isFinite(daysBetween) && daysBetween <= windowDays
  })).length

  return Math.round((100 * recurring) / resolved.length)
}

export function filterClusters(records, query, locality) {
  const term = query.trim().toLowerCase()
  return records.filter((cluster) => (
    (locality === 'Bhopal (all)' || cluster.locality === locality)
    && containsTerm([cluster.id, cluster.title, cluster.locality, cluster.category, cluster.area, cluster.priority, cluster.verification, cluster.why], term)
  ))
}

export function filterComplaints(records, query, locality) {
  const term = query.trim().toLowerCase()
  return records.filter((complaint) => (
    (locality === 'Bhopal (all)' || complaint.locality === locality)
    && containsTerm([complaint.id, complaint.clusterId, complaint.issue, complaint.description, complaint.locality, complaint.category, complaint.source, complaint.status, complaint.verification], term)
  ))
}

export function sortRecords(records, getValue, direction = 'asc') {
  const multiplier = direction === 'desc' ? -1 : 1
  return [...records].sort((a, b) => {
    const left = getValue(a)
    const right = getValue(b)
    if (left == null && right != null) return 1
    if (right == null && left != null) return -1
    if (left == null || right == null) return 0

    const comparison = typeof left === 'number' && typeof right === 'number'
      ? left - right
      : String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: 'base' })
    return comparison * multiplier
  })
}

export function deriveInterventions({ records, actions, complaints, clusters }) {
  return records.map((intervention) => {
    const action = actions.find((item) => item.id === intervention.actionId)
    const cluster = clusters.find((item) => item.id === intervention.clusterId)
    if (!action || !cluster) {
      throw new Error(`Intervention ${intervention.id} references a missing action or problem group`)
    }

    const groupComplaints = complaints.filter((item) => item.clusterId === intervention.clusterId)
    const before = groupComplaints.filter((item) => item.date < intervention.date).length
    const after = groupComplaints.length - before
    const outcome = action.status !== 'Completed' || before === 0
      ? 'Under follow-up'
      : after <= before * 0.5
        ? 'Reduced'
        : after >= before * 0.8
          ? 'Recurring'
          : 'Under follow-up'

    return { ...intervention, action, status: action.status, before, after, outcome, cluster }
  })
}

export function getNextStep(actions, clusterId) {
  const openAction = actions
    .filter((action) => action.clusterId === clusterId && action.status !== 'Completed')
    .sort((a, b) => (a.status === 'Pending' ? 0 : 1) - (b.status === 'Pending' ? 0 : 1))[0]

  if (openAction) {
    return openAction.status === 'Pending'
      ? { kind: 'assign', action: openAction, text: openAction.title, hint: 'Not assigned yet. Pick a team to start it.', cta: 'Assign to a team' }
      : { kind: 'doing', action: openAction, text: openAction.title, hint: `In progress with ${openAction.assignee}. Mark it done when finished.`, cta: 'Update progress' }
  }

  return { kind: 'review', action: null, text: 'Check whether complaints have stopped coming', hint: 'The earlier step is complete. See if similar complaints returned.', cta: 'See follow-up result' }
}

function updateAction(actions, id, update) {
  return actions.map((action) => action.id === id ? { ...action, ...update(action) } : action)
}

export function assignAction(actions, id, assignee) {
  return updateAction(actions, id, (action) => ({
    assignee,
    status: action.status === 'Pending' && assignee !== 'Unassigned' ? 'In Progress' : action.status,
  }))
}

export function setActionStatus(actions, id, status) {
  if (!ACTION_STATUSES.has(status)) throw new Error(`Unsupported action status: ${status}`)
  return updateAction(actions, id, () => ({ status }))
}

export function appendActionNote(actions, id, note) {
  const text = note.trim()
  if (!text) return actions
  return updateAction(actions, id, (action) => ({ notes: [...action.notes, text] }))
}
