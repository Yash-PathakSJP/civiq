import { ArrowRight } from 'lucide-react'
import { Wrap, H2, Lead, Cta } from './ui.jsx'
import Reveal from './Reveal.jsx'

export default function FinalCTA() {
  return (
    <Wrap className="relative isolate overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-teal-dark text-center">
      <div className="pointer-events-none absolute -left-32 -top-40 h-96 w-96 rounded-full bg-teal/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -right-32 h-[28rem] w-[28rem] rounded-full border border-white/10" />
      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center py-4">
        <p className="mb-5 rounded-full border border-white/15 bg-white/[.08] px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-cyan-100">Start with the demo</p>
        <H2 light>Let’s build smarter, more responsive cities.</H2>
        <Lead light>Explore how CIVIQ can turn scattered public grievances into clearer, actionable civic intelligence.</Lead>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Cta>Enter Demo Dashboard <ArrowRight size={16} /></Cta>
          <Cta href="#solution" ghost light>Learn more about CIVIQ</Cta>
        </div>
      </Reveal>
    </Wrap>
  )
}
