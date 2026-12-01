import Navbar from '../components/Navbar.jsx'
import HeroSection from '../components/HeroSection.jsx'
import ProblemSection from '../components/ProblemSection.jsx'
import SolutionSection from '../components/SolutionSection.jsx'
import InsightsStorySection from '../components/InsightsStorySection.jsx'
import DifferentiatorsSection from '../components/DifferentiatorsSection.jsx'
import WorkflowSection from '../components/WorkflowSection.jsx'
import PlatformPreviewSection from '../components/PlatformPreviewSection.jsx'
import ImpactSection from '../components/ImpactSection.jsx'
import ResponsibleAISection from '../components/ResponsibleAISection.jsx'
import FinalCTA from '../components/FinalCTA.jsx'
import Footer from '../components/Footer.jsx'
import ScrollControls from '../components/ScrollControls.jsx'
export default function Landing() {
  return (
    <div className="landing">
      <Navbar />
      <main>
        <HeroSection /><ProblemSection /><SolutionSection /><InsightsStorySection /><DifferentiatorsSection /><WorkflowSection />
        <PlatformPreviewSection /><ImpactSection /><ResponsibleAISection /><FinalCTA />
      </main>
      <Footer />
      <ScrollControls />
    </div>
  )
}
