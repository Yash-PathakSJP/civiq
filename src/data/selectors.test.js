import { describe, expect, it } from 'vitest'
import {
  appendActionNote,
  assignAction,
  calculateRecurrenceRate,
  deriveInterventions,
  filterClusters,
  filterComplaints,
  getNextStep,
  sortRecords,
  setActionStatus,
} from './selectors.js'

describe('calculateRecurrenceRate', () => {
  it('counts later complaints within 30 days for resolved complaints', () => {
    const records = [
      { date: '2026-01-01', status: 'Resolved' },
      { date: '2026-01-31', status: 'Open' },
      { date: '2026-03-01', status: 'Resolved' },
      { date: '2026-04-01', status: 'Open' },
    ]

    expect(calculateRecurrenceRate(records)).toBe(50)
  })

  it('returns null when no complaints are resolved and ignores invalid dates', () => {
    expect(calculateRecurrenceRate([{ date: '2026-01-01', status: 'Open' }])).toBeNull()
    expect(calculateRecurrenceRate([
      { date: 'not-a-date', status: 'Resolved' },
      { date: 'also-not-a-date', status: 'Open' },
    ])).toBe(0)
  })
})

describe('filtering', () => {
  const clusters = [
    { id: 'C-101', title: 'Drain blockage', category: 'Drainage', locality: 'Shastri Nagar', area: 'Ward 9' },
    { id: 'C-102', title: 'Water quality', category: 'Water', locality: 'MP Nagar', area: 'Zone 3' },
  ]
  const complaints = [
    { id: 'GR-1', description: 'Blocked drain near market', category: 'Drainage', locality: 'Shastri Nagar' },
    { id: 'GR-2', description: 'Water smells unusual', category: 'Water', locality: 'MP Nagar' },
  ]

  it('filters problem groups case-insensitively and respects the selected locality', () => {
    expect(filterClusters(clusters, '  DRAIN ', 'Bhopal (all)')).toEqual([clusters[0]])
    expect(filterClusters(clusters, '', 'MP Nagar')).toEqual([clusters[1]])
    expect(filterClusters(clusters, 'undefined', 'Bhopal (all)')).toEqual([])
  })

  it('searches complaint IDs and descriptions without changing source records', () => {
    expect(filterComplaints(complaints, 'gr-2', 'Bhopal (all)')).toEqual([complaints[1]])
    expect(filterComplaints(complaints, 'drain', 'MP Nagar')).toEqual([])
    expect(filterComplaints(complaints, 'undefined', 'Bhopal (all)')).toEqual([])
    expect(complaints).toHaveLength(2)
  })

  it('searches complaint status and source as well as issue details', () => {
    const records = [{ id: 'GR-3', status: 'Open', source: 'Field note', locality: 'Kolar', verification: 'Reported' }]
    expect(filterComplaints(records, 'field note', 'Bhopal (all)')).toEqual(records)
    expect(filterComplaints(records, 'reported', 'Bhopal (all)')).toEqual(records)
    expect(filterComplaints(records, 'resolved', 'Bhopal (all)')).toEqual([])
  })
})

describe('sorting', () => {
  const rows = [
    { id: 'A-10', count: 10, value: null },
    { id: 'A-2', count: 2, value: 'Alpha' },
    { id: 'A-1', count: 1, value: 'Zulu' },
  ]

  it('sorts numeric and text values in either direction without mutating input', () => {
    expect(sortRecords(rows, (row) => row.count).map((row) => row.id)).toEqual(['A-1', 'A-2', 'A-10'])
    expect(sortRecords(rows, (row) => row.id, 'desc').map((row) => row.id)).toEqual(['A-10', 'A-2', 'A-1'])
    expect(rows.map((row) => row.id)).toEqual(['A-10', 'A-2', 'A-1'])
  })

  it('keeps missing values last in both sort directions', () => {
    expect(sortRecords(rows, (row) => row.value, 'desc').map((row) => row.id)).toEqual(['A-1', 'A-2', 'A-10'])
  })
})

describe('intervention outcomes', () => {
  const clusters = [
    { id: 'C-reduced', title: 'Reduced', locality: 'Central' },
    { id: 'C-recurring', title: 'Recurring', locality: 'Central' },
    { id: 'C-pending', title: 'Pending', locality: 'Central' },
    { id: 'C-between', title: 'Between', locality: 'Central' },
  ]
  const records = clusters.map((cluster, index) => ({ id: `I-${index}`, clusterId: cluster.id, actionId: `A-${index}`, date: '2026-02-01' }))
  const complaints = [
    ...['C-reduced', 'C-recurring', 'C-pending', 'C-between'].flatMap((clusterId, index) => {
      const afterCounts = [2, 4, 2, 3]
      return [
        ...[1, 2, 3, 4].map((day) => ({ clusterId, date: `2026-01-${String(day * 5).padStart(2, '0')}` })),
        ...Array.from({ length: afterCounts[index] }, (_, day) => ({ clusterId, date: `2026-02-${String(day + 2).padStart(2, '0')}` })),
      ]
    }),
  ]

  it('derives before/after counts and classifies reduced, recurring, between-threshold, and ongoing work', () => {
    const results = deriveInterventions({
      records,
      actions: [
        { id: 'A-0', status: 'Completed' },
        { id: 'A-1', status: 'Completed' },
        { id: 'A-2', status: 'In Progress' },
        { id: 'A-3', status: 'Completed' },
      ],
      complaints,
      clusters,
    })

    expect(results.map(({ before, after, outcome }) => ({ before, after, outcome }))).toEqual([
      { before: 4, after: 2, outcome: 'Reduced' },
      { before: 4, after: 4, outcome: 'Recurring' },
      { before: 4, after: 2, outcome: 'Under follow-up' },
      { before: 4, after: 3, outcome: 'Under follow-up' },
    ])
  })

  it('does not claim recurrence without any before-intervention baseline', () => {
    const [result] = deriveInterventions({
      records: [{ id: 'I-zero', clusterId: 'C-pending', actionId: 'A-zero', date: '2026-02-01' }],
      actions: [{ id: 'A-zero', status: 'Completed' }],
      complaints: [{ clusterId: 'C-pending', date: '2026-02-02' }],
      clusters,
    })

    expect(result).toMatchObject({ before: 0, after: 1, outcome: 'Under follow-up' })
  })

  it('rejects broken fixture references instead of failing later in the UI', () => {
    expect(() => deriveInterventions({
      records: [{ id: 'I-missing', clusterId: 'C-missing', actionId: 'A-missing', date: '2026-02-01' }],
      actions: [],
      complaints: [],
      clusters,
    })).toThrow(/missing action or problem group/)
  })
})

describe('action transitions', () => {
  const actions = [
    { id: 'A-1', clusterId: 'C-1', status: 'Pending', assignee: 'Unassigned', notes: [] },
    { id: 'A-2', clusterId: 'C-1', status: 'Completed', assignee: 'Team A', notes: [] },
  ]

  it('starts assigned pending work and preserves completed status', () => {
    expect(assignAction(actions, 'A-1', 'Team B')[0]).toMatchObject({ status: 'In Progress', assignee: 'Team B' })
    expect(assignAction(actions, 'A-1', 'Unassigned')[0].status).toBe('Pending')
    expect(assignAction(actions, 'A-2', 'Team B')[1].status).toBe('Completed')
  })

  it('updates status and appends only non-empty trimmed notes immutably', () => {
    expect(setActionStatus(actions, 'A-1', 'Completed')[0].status).toBe('Completed')
    expect(() => setActionStatus(actions, 'A-1', 'Unknown')).toThrow(/Unsupported action status/)
    expect(appendActionNote(actions, 'A-1', '  inspected onsite  ')[0].notes).toEqual(['inspected onsite'])
    expect(appendActionNote(actions, 'A-1', '   ')).toBe(actions)
    expect(actions[0].notes).toEqual([])
  })

  it('returns the correct next-step type for assigned and finished work', () => {
    expect(getNextStep(actions, 'C-1').kind).toBe('assign')
    expect(getNextStep(actions, 'missing').kind).toBe('review')
  })
})
