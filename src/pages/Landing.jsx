import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import HeroSection from '../components/HeroSection.jsx'
import ProblemSection from '../components/ProblemSection.jsx'
import SolutionSection from '../components/SolutionSection.jsx'
import DifferentiatorsSection from '../components/DifferentiatorsSection.jsx'
import WorkflowSection from '../components/WorkflowSection.jsx'
import PlatformPreviewSection from '../components/PlatformPreviewSection.jsx'
import ImpactSection from '../components/ImpactSection.jsx'
import ResponsibleAISection from '../components/ResponsibleAISection.jsx'
import FinalCTA from '../components/FinalCTA.jsx'
import Footer from '../components/Footer.jsx'
export default function Landing() {
  const [top, setTop] = useState(false)
  useEffect(() => { const f = () => setTop(window.scrollY > 600); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  return (
    <div className="landing">
      <Navbar />
      <main>
        <HeroSection /><ProblemSection /><SolutionSection /><DifferentiatorsSection /><WorkflowSection />
        <PlatformPreviewSection /><ImpactSection /><ResponsibleAISection /><FinalCTA />
      </main>
      <Footer />
      {top && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top" className="fixed bottom-5 right-5 z-40 rounded-full bg-teal p-3 text-white shadow-lg shadow-navy/20 transition hover:-translate-y-1 hover:bg-teal-dark"><ArrowUp size={18} /></button>}
    </div>
  )
}
