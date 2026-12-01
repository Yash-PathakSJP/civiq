import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function ScrollControls() {
  const progressRef = useRef(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let frame = 0
    const requestFrame = window.requestAnimationFrame?.bind(window)
      ?? ((callback) => window.setTimeout(() => callback(performance.now()), 16))
    const cancelFrame = window.cancelAnimationFrame?.bind(window) ?? window.clearTimeout.bind(window)
    const update = () => {
      if (frame) return
      frame = requestFrame(() => {
        const range = document.documentElement.scrollHeight - window.innerHeight
        const progress = range > 0 ? Math.min(window.scrollY / range, 1) : 0
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
        const shouldShowTop = window.scrollY > 600
        setShowTop((current) => current === shouldShowTop ? current : shouldShowTop)
        frame = 0
      })
    }

    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      cancelFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="landing-scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <button
        type="button"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        })}
        aria-label="Scroll to top"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        className="landing-back-to-top"
        data-visible={showTop}
      >
        <ArrowUp size={18} />
      </button>
    </>
  )
}
