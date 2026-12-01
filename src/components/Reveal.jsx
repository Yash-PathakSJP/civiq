import { useEffect, useRef } from 'react'

export default function Reveal({ as: Element = 'div', delay = 0, className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('is-visible', entry.isIntersecting)
    }, { rootMargin: '-8% 0px -8% 0px', threshold: 0 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <Element ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</Element>
}
