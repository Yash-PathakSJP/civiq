const iconParts = {
  intake: <><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M5 18v3h14v-3" /><circle cx="12" cy="7" r="1" /></>,
  understand: <><path d="M5 3h10l4 4v14H5z" /><path d="M14 3v5h5M8 12h8m-8 4h6" /><circle cx="16" cy="18" r="3" /></>,
  patterns: <><circle cx="6" cy="7" r="2" /><circle cx="18" cy="7" r="2" /><circle cx="12" cy="18" r="2" /><path d="m8 8 3 8m5-8-3 8M8 7h8" /></>,
  causes: <><path d="M9 18h6m-5 3h4" /><path d="M8 14a6 6 0 1 1 8 0c-1 .8-1 1.5-1 2h-6c0-.5 0-1.2-1-2Z" /><path d="M12 5v2m-5 1 1.5 1M17 8l-1.5 1" /></>,
  actions: <><path d="m5 12 4 4L19 6" /><path d="M12 3a9 9 0 1 0 9 9" /><path d="M16 3h5v5" /></>,
  monitor: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-5 3 2 5-7" /><circle cx="19" cy="5" r="1.5" /></>,
}

export default function WorkflowIcon({ name, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconParts[name]}
    </svg>
  )
}
