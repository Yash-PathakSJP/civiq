import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-mist px-5 py-10">
      <section className="w-full max-w-lg rounded-card border border-line bg-white p-6 text-center shadow-card sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[.14em] text-teal">CIVIQ</p>
        <p className="mt-4 text-5xl font-extrabold tracking-tight text-navy">404</p>
        <h1 className="mt-2 text-2xl font-bold text-navy">Page not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-secondary">That address does not match a CIVIQ page. Return to the workspace or start again from the landing page.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex min-h-10 items-center rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2">CIVIQ home</Link>
          <Link to="/dashboard" className="inline-flex min-h-10 items-center rounded-xl bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2">Go to dashboard</Link>
        </div>
      </section>
    </main>
  )
}
