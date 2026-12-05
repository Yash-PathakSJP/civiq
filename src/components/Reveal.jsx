import { useEffect, useRef, useState } from 'react'
const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
export function R({ as: Tag = 'div', d = 0, className = '', children, ...p }) {
  const ref = useRef(null), [on, setOn] = useState(reduce)
  useEffect(() => {
    if (reduce) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '-4% 0px -4% 0px' })
    io.observe(ref.current); return () => io.disconnect()
  }, [])
  return <Tag ref={ref} style={{ transitionDelay: on ? d + 'ms' : '0ms' }} className={`rv ${on ? 'in' : ''} ${className}`} {...p}>{children}</Tag>
}
