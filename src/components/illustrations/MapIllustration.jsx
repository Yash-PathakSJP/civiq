export default function MapIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 520 340" className={className} fill="none" role="img" aria-label="Illustrative map with civic issue locations">
      <rect x="1" y="1" width="518" height="338" rx="26" className="fill-white" />
      <path d="M-8 84 112 32l105 40 105-45 210 50M-4 224l130-66 89 41 96-49 215 54M90 350l63-107 105-39 70 50 88-38 122 42M206-8l-24 97 48 78-31 86 43 94M387-12l-36 104 35 65-34 90 53 103" stroke="rgb(var(--civiq-border))" strokeWidth="18" strokeLinecap="round" />
      <path d="M-8 84 112 32l105 40 105-45 210 50M-4 224l130-66 89 41 96-49 215 54M90 350l63-107 105-39 70 50 88-38 122 42M206-8l-24 97 48 78-31 86 43 94M387-12l-36 104 35 65-34 90 53 103" stroke="white" strokeWidth="12" strokeLinecap="round" />
      <path d="M33 133h83m264 59h84M248 22v40M126 275h64m213-193h73" stroke="rgb(var(--civiq-teal-light))" strokeOpacity=".3" strokeWidth="6" strokeLinecap="round" />
      <path d="M185 153c0-20 16-36 36-36s36 16 36 36c0 25-36 66-36 66s-36-41-36-66Z" fill="rgb(var(--civiq-teal))" />
      <circle cx="221" cy="153" r="12" fill="white" />
      <path d="M338 112c0-16 13-29 29-29s29 13 29 29c0 21-29 55-29 55s-29-34-29-55Z" fill="rgb(var(--civiq-amber))" />
      <circle cx="367" cy="112" r="10" fill="white" />
      <path d="M329 234c0-14 11-25 25-25s25 11 25 25c0 18-25 46-25 46s-25-28-25-46Z" fill="rgb(var(--civiq-risk))" />
      <circle cx="354" cy="234" r="8" fill="white" />
      <circle cx="113" cy="86" r="5" fill="rgb(var(--civiq-teal-light))" />
      <circle cx="440" cy="264" r="5" fill="rgb(var(--civiq-teal-light))" />
    </svg>
  )
}
