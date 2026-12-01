import { Component } from 'react'
import { Link, useLocation } from 'react-router-dom'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('CIVIQ route rendering failed', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-mist px-5 py-10">
          <section className="w-full max-w-lg rounded-card border border-line bg-white p-6 text-center shadow-card sm:p-8" role="alert">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-teal">CIVIQ</p>
            <h1 className="mt-2 text-2xl font-bold text-navy">This page could not be loaded</h1>
            <p className="mt-2 text-sm leading-relaxed text-secondary">The page encountered an unexpected problem. You can return to the dashboard or reload and try again.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link to="/" className="inline-flex min-h-10 items-center rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2">CIVIQ home</Link>
              <Link to="/dashboard" className="inline-flex min-h-10 items-center rounded-xl bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2">Go to dashboard</Link>
              <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-10 items-center rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2">Reload page</button>
            </div>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}

export default function RouteErrorBoundary({ children }) {
  const { pathname, key } = useLocation()
  return <ErrorBoundary key={`${pathname}:${key}`}>{children}</ErrorBoundary>
}
