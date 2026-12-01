import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, X } from 'lucide-react'
import { Card as BaseCard } from '../ui.jsx'
import { sortRecords } from '../../data/selectors.js'
export const Card = ({ className = '', ...props }) => <BaseCard {...props} className={`dash-card min-w-0 ${className}`} />
const T = {
  High: 'border-risk/15 bg-risk-tint text-risk-dark',
  Medium: 'border-amber/25 bg-amber-tint text-amber-dark',
  Low: 'border-teal/15 bg-teal-tint text-teal-dark',
  Pending: 'border-amber/25 bg-amber-tint text-amber-dark',
  'In Progress': 'border-teal/15 bg-teal-tint text-teal-dark',
  Completed: 'border-teal bg-teal text-white',
  Open: 'border-risk/15 bg-risk-tint text-risk-dark',
  Resolved: 'border-teal/15 bg-teal-tint text-teal-dark',
  Reported: 'border-amber/25 bg-amber-tint text-amber-dark',
  Corroborated: 'border-teal/15 bg-teal-tint text-teal-dark',
  'Officially Verified': 'border-navy bg-navy text-white',
  Recurring: 'border-risk/15 bg-risk-tint text-risk-dark',
  Reduced: 'border-teal bg-teal text-white',
  'Under follow-up': 'border-amber/25 bg-amber-tint text-amber-dark',
}
export const Badge = ({ children }) => <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none ${T[children] || 'border-slate-200 bg-slate-50 text-slate-600'}`}>{children}</span>
export const Stat = ({ icon: I, label, value, note, tone }) => (
  <Card className="p-5 sm:p-6"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="break-words text-3xl font-extrabold tracking-tight text-navy" data-display>{value}</p><p className="mt-1 text-sm font-semibold text-slate-700">{label}</p></div>
    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone === 'risk' ? 'bg-risk-tint text-risk-dark' : tone === 'amber' ? 'bg-amber-tint text-amber-dark' : 'bg-teal-tint text-teal'}`}><I size={20} /></span></div>
    {note && <p className="mt-2 text-sm leading-relaxed text-slate-500">{note}</p>}</Card>
)
export const PageHead = ({ title, desc }) => <div className="mb-8"><p className="mb-2 text-[10px] font-bold uppercase tracking-[.18em] text-teal">CIVIQ Intelligence</p><h1 className="dash-page-title text-2xl font-bold text-navy sm:text-3xl">{title}</h1><p className="mt-2 max-w-3xl leading-relaxed text-secondary">{desc}</p></div>
export const H3 = ({ children, right }) => <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-bold tracking-tight text-navy">{children}</h3>{right}</div>
export const Btn = ({ ghost, className = '', ...p }) => <button {...p} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 ${ghost ? 'border border-line bg-white text-navy hover:border-teal/40 hover:bg-mist' : 'bg-teal text-white shadow-sm shadow-navy/10 hover:bg-teal-dark'} ${className}`} />
export const Note = ({ children }) => <p className="rounded-xl border border-amber/30 bg-amber-tint px-4 py-3 text-sm leading-relaxed text-amber-dark">{children}</p>
export const Empty = ({ children = 'No records match the current filters.' }) => <p className="rounded-xl border border-dashed border-line bg-white p-6 text-center text-sm text-slate-500">{children}</p>
export const Sel = ({ label, value, onChange, options }) => (
  <label className="block min-w-0 text-sm text-slate-600"><span className="mb-1.5 block text-xs font-semibold text-navy-light">{label}</span>
    <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full border border-line bg-white px-3 py-2.5 text-sm text-navy shadow-sm transition focus:outline-none">{options.map((o) => <option key={o}>{o}</option>)}</select></label>
)
export function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const previousFocus = document.activeElement
    const dialog = dialogRef.current
    const firstFocusable = dialog?.querySelector('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    const initialFocus = firstFocusable || dialog
    initialFocus?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialog) return
      const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (!first) {
        event.preventDefault()
        dialog.focus()
      } else if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4">
      <button type="button" tabIndex={-1} aria-label="Close dialog" className="absolute inset-0 cursor-default border-0 bg-navy/55 p-0" onClick={onClose} />
      <div ref={dialogRef} tabIndex={-1} className="dash-modal dash-card relative z-[1] max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-card border border-line bg-white p-5 shadow-card focus:outline-none sm:p-6" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="mb-5 flex items-start justify-between gap-4"><h2 id={titleId} className="text-xl font-bold text-navy">{title}</h2><button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-mist hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"><X size={18} /></button></div>
        {children}
      </div>
    </div>
  )
}

export function Table({ cols, rows, onRow, selectedRowId, variant = '', rowActionText = 'Open', rowActionLabel = 'Open', rowActionHeading = 'Action' }) {
  const [sort, setSort] = useState({ index: -1, direction: 'asc' })
  const sortColumn = sort.index >= 0 ? cols[sort.index] : null
  const visibleRows = useMemo(() => sortColumn?.[2]
    ? sortRecords(rows, sortColumn[2], sort.direction)
    : rows, [rows, sortColumn, sort.direction])

  if (rows.length === 0) return <Empty />
  const clickable = typeof onRow === 'function'

  const handleRowClick = (event, row) => {
    const target = event.target instanceof Element ? event.target : null
    if (target?.closest('button, a, input, select, textarea, [role="button"]')) return
    onRow(row)
  }
  const toggleSort = (index) => {
    setSort((current) => current.index === index
      ? { index, direction: current.direction === 'asc' ? 'desc' : 'asc' }
      : { index, direction: 'asc' })
  }

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keyboard focus enables scrolling the table region. */}
      <div className={`dash-table-shell ${variant === 'problem-groups' ? 'dash-table-shell--problem-groups' : ''}`} role="region" aria-label="Scrollable data table" tabIndex={0}>
        <table className={`dash-table w-full min-w-[720px] text-left text-sm ${variant === 'problem-groups' ? 'dash-table--problem-groups min-w-[920px]' : ''}`}>
          <thead>
            <tr>{cols.map(([heading, , getSortValue], index) => {
              const active = sort.index === index
              const SortIcon = !active ? ArrowUpDown : sort.direction === 'asc' ? ArrowUp : ArrowDown
              return (
                <th key={heading || index} scope="col" aria-sort={active ? sort.direction === 'asc' ? 'ascending' : 'descending' : undefined} className="whitespace-nowrap px-4 text-left">
                  {getSortValue ? <button type="button" className="inline-flex items-center gap-1.5 rounded px-1 py-1 text-left transition hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal" onClick={() => toggleSort(index)}>{heading}<SortIcon size={13} aria-hidden="true" /></button> : heading}
                </th>
              )
            })}{clickable && <th scope="col" className="whitespace-nowrap px-4 text-left">{rowActionHeading}</th>}</tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.id} aria-selected={selectedRowId === row.id ? 'true' : undefined} onClick={clickable ? (event) => handleRowClick(event, row) : undefined} className={clickable ? 'cursor-pointer' : ''}>
                {cols.map(([heading, render], index) => <td key={heading || index} className="px-4 align-top text-slate-700">{render(row)}</td>)}
                {clickable && <td className="px-4 align-top"><Btn type="button" ghost className="min-h-8 px-3 py-1 text-xs" aria-label={`${rowActionLabel} ${row.id}`} onClick={(event) => { event.stopPropagation(); onRow(row) }}>{rowActionText}</Btn></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
