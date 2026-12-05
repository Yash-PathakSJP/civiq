import { Wrap, H2, Lead, Cta } from './ui.jsx'
export default function FinalCTA() {
  return (
    <Wrap className="bg-gradient-to-br from-navy to-[#0f4a58] text-center">
      <div className="mx-auto flex flex-col items-center">
        <H2 light>Let's build smarter, more responsive cities.</H2>
        <Lead light>Explore how CIVIQ transforms scattered public grievances into actionable civic intelligence.</Lead>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Cta>Enter Demo Dashboard →</Cta><Cta href="#solution" ghost light>Learn More About CIVIQ</Cta></div>
      </div>
    </Wrap>
  )
}
