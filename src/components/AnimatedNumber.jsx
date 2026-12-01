import { useEffect, useRef, useState } from 'react'

export default function AnimatedNumber({ value, suffix = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const requestFrame = window.requestAnimationFrame?.bind(window)
      ?? ((callback) => window.setTimeout(() => callback(performance.now()), 16))
    const cancelFrame = window.cancelAnimationFrame?.bind(window) ?? window.clearTimeout.bind(window)
    const animate = () => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        setShown(value)
        return undefined
      }

      let frame = 0
      let start = 0
      const tick = (now) => {
        if (!start) start = now
        const progress = Math.min((now - start) / 850, 1)
        const eased = 1 - (1 - progress) ** 4
        setShown(Math.round(value * eased))
        if (progress < 1) frame = requestFrame(tick)
      }
      frame = requestFrame(tick)
      return () => cancelFrame(frame)
    }

    if (!('IntersectionObserver' in window)) return animate()

    let stopAnimation
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || stopAnimation) return
      stopAnimation = animate()
      observer.disconnect()
    }, { threshold: 0.3 })
    observer.observe(element)

    return () => {
      observer.disconnect()
      stopAnimation?.()
    }
  }, [value])

  return <span ref={ref}>{new Intl.NumberFormat('en-IN').format(shown)}{suffix}</span>
}
