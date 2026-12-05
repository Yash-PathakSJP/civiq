// Central SYNTHETIC dataset. All modules derive from this. Not real government data.
export const TODAY = '2026-11-30'
const srcs = ['Helpline-style record', 'Citizen submission', 'Field note']
const defs = [
  { id: 'C-101', title: 'Recurring Drainage Blockage', category: 'Drainage', locality: 'Shastri Nagar', area: 'Ward 9', priority: 'High', verification: 'Corroborated', pos: [150, 125],
    why: 'Every closed complaint was followed by a similar one within 30 days.', open: 2,
    texts: ['Drain blocked near market lane, dirty water on road', 'Overflowing drain on nearby street after cleaning', 'Same drain choked again, silt and waste visible'],
    dates: ['08-04', '08-19', '09-02', '09-30', '10-14', '10-28', '11-09', '11-18', '11-24'] },
  { id: 'C-102', title: 'Water Supply Quality Concern', category: 'Water', locality: 'MP Nagar', area: 'Zone 3', priority: 'High', verification: 'Reported', pos: [245, 85], open: 4,
    why: 'Low volume, but smell and colour reports could signal a health risk. Needs verification, not a conclusion.',
    texts: ['Tap water has a foul smell since morning', 'Muddy, discoloured water from taps in our lane', 'Water smells bad, children avoided drinking it', 'Foul-smelling water again, several houses affected'],
    dates: ['11-12', '11-17', '11-21', '11-26'] },
  { id: 'C-103', title: 'Road Damage', category: 'Roads', locality: 'Arera Colony', area: 'Ward 14', priority: 'Low', verification: 'Officially Verified', pos: [305, 150], open: 0,
    why: 'Repair recorded; only one later complaint.', texts: ['Pothole on main road near junction', 'Road surface broken, two-wheelers skidding'],
    dates: ['08-10', '08-26', '09-08', '09-15', '11-02'] },
  { id: 'C-104', title: 'Solid Waste Overflow', category: 'Waste', locality: 'Kolar', area: 'Zone 5', priority: 'Medium', verification: 'Reported', pos: [95, 175], open: 1,
    why: 'Steady repeat complaints; follow-up under way.', texts: ['Garbage bins overflowing, not collected', 'Waste piled at the corner for days'],
    dates: ['09-06', '09-20', '10-04', '10-18', '10-29', '11-10', '11-23'] },
  { id: 'C-105', title: 'Sewage Overflow', category: 'Drainage', locality: 'Bairagarh', area: 'Ward 22', priority: 'Medium', verification: 'Reported', pos: [65, 70], open: 1,
    why: 'Repeat overflow reports across three weeks.', texts: ['Sewage overflowing from chamber onto road', 'Chamber overflow again near the lane entrance'],
    dates: ['10-09', '10-30', '11-14', '11-27'] },
]
let n = 1000
export const complaints = defs.flatMap((d) => d.dates.map((m, i) => ({
  id: `GR-${++n}`, clusterId: d.id, category: d.category, issue: d.title, description: d.texts[i % d.texts.length], locality: d.locality,
  date: '2026-' + m, source: srcs[n % 3], verification: d.verification, status: i >= d.dates.length - d.open ? 'Open' : 'Resolved' })))
const gap = (a, b) => (new Date(b) - new Date(a)) / 864e5
export const clusters = defs.map((d) => {
  const cs = complaints.filter((c) => c.clusterId === d.id), res = cs.filter((c) => c.status === 'Resolved')
  const rec = res.filter((r) => cs.some((c) => c.date > r.date && gap(r.date, c.date) <= 30)).length
  return { ...d, count: cs.length, first: cs[0].date, last: cs.at(-1).date, recurrence: res.length ? Math.round((100 * rec) / res.length) : null, emerging: cs[0].date >= '2026-11-01' }
})
export const trend = [['Dec', 118], ['Jan', 124], ['Feb', 131], ['Mar', 127], ['Apr', 140], ['May', 152], ['Jun', 149], ['Jul', 163], ['Aug', 171], ['Sep', 166], ['Oct', 184], ['Nov', 198]].map(([m, v]) => ({ m, v }))
export const teams = ['Unassigned', 'Demo Field Team A', 'Demo Field Team B', 'Demo Water Quality Cell']
export const actions0 = [
  { id: 'A-201', clusterId: 'C-101', title: 'Inspect the connected drainage network in Shastri Nagar', dept: 'Drainage cell (suggested)', reason: 'Repeat blockage after every closure. Look beyond surface cleaning.', status: 'Pending', created: '2026-11-25' },
  { id: 'A-202', clusterId: 'C-102', title: 'Arrange water-quality testing in Zone 3', dept: 'Water supply / health team (suggested)', reason: 'Smell and colour reports. Verify by authorised testing before any conclusion.', status: 'Pending', created: '2026-11-26' },
  { id: 'A-203', clusterId: 'C-103', title: 'Repair recurring road damage in Ward 14', dept: 'Roads cell (suggested)', reason: 'Repeated surface damage at one junction.', status: 'Completed', created: '2026-09-18' },
  { id: 'A-204', clusterId: 'C-104', title: 'Review waste collection schedule in Zone 5', dept: 'Sanitation team (suggested)', reason: 'Bins overflow repeatedly between collections.', status: 'In Progress', created: '2026-10-20' },
  { id: 'A-205', clusterId: 'C-101', title: 'Surface cleaning of drain (earlier action)', dept: 'Drainage cell (suggested)', reason: 'Initial response to the first complaints.', status: 'Completed', created: '2026-09-04' },
  { id: 'A-206', clusterId: 'C-105', title: 'Inspect sewer chamber in Bairagarh', dept: 'Sewerage cell (suggested)', reason: 'Overflow repeats every 2 to 3 weeks.', status: 'Pending', created: '2026-11-28' },
].map((a) => ({ assignee: a.status === 'Pending' ? 'Unassigned' : 'Demo Field Team A', notes: [], ...a }))
export const ivs = [
  { id: 'I-301', clusterId: 'C-103', actionId: 'A-203', date: '2026-09-20', follow: '2026-10-20' },
  { id: 'I-302', clusterId: 'C-104', actionId: 'A-204', date: '2026-10-22', follow: '2026-11-22' },
  { id: 'I-303', clusterId: 'C-101', actionId: 'A-205', date: '2026-09-05', follow: '2026-10-05' },
]
export const rca = {
  'C-101': { summary: 'Blockage complaints in Shastri Nagar keep returning after each closure.', patterns: ['Each closure was followed by a similar complaint within 30 days', 'Nearby streets report the same symptom', 'Silt and waste are mentioned repeatedly'], hyp: [['Repeated blockage in a connected drainage segment', 'Moderate'], ['Recurring waste accumulation near the inlet', 'Moderate'], ['Possible capacity or maintenance gap', 'Low']], missing: ['Drain inspection records', 'Technical capacity assessment'], steps: ['Physically inspect the connected drainage network', 'Review previous action notes'] },
  'C-102': { summary: 'Few complaints, but they describe smell and discolouration of tap water.', patterns: ['Four reports in 15 days, all open', 'Same wording across different households'], hyp: [['Possible contamination along the supply line', 'Low'], ['Possible disturbance after recent pipe work', 'Low']], missing: ['Water test results', 'Pipeline and sewer layout'], steps: ['Arrange authorised water-quality sampling', 'Check the affected supply area'] },
  'C-103': { summary: 'Road damage at one junction, repaired in September.', patterns: ['Four complaints before repair, one after'], hyp: [['Earlier patching did not last', 'Moderate']], missing: ['Repair specification'], steps: ['Re-inspect the repaired section'] },
  'C-104': { summary: 'Garbage bins in Kolar overflow between collections.', patterns: ['Complaints continue about every two weeks'], hyp: [['Collection frequency lower than demand', 'Moderate'], ['Bins undersized for the area', 'Low']], missing: ['Collection logs'], steps: ['Compare collection logs with complaint dates'] },
  'C-105': { summary: 'Sewer chamber near a lane entrance overflows repeatedly.', patterns: ['Overflow repeats every 2 to 3 weeks'], hyp: [['Partial blockage downstream of the chamber', 'Moderate']], missing: ['Sewer line condition survey'], steps: ['Inspect chamber and downstream line'] },
}
