import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import DemoAccess from './pages/DemoAccess.jsx'
import DashboardLayout from './components/dashboard/Layout.jsx'
import RouteErrorBoundary from './components/RouteErrorBoundary.jsx'
import NotFound from './pages/NotFound.jsx'

const Overview = lazy(() => import('./pages/dashboard/Overview.jsx'))
const IssueIntelligence = lazy(() => import('./pages/dashboard/IssueIntelligence.jsx'))
const RootCauseAnalysis = lazy(() => import('./pages/dashboard/RootCauseAnalysis.jsx'))
const ActionCentre = lazy(() => import('./pages/dashboard/ActionCentre.jsx'))
const InterventionTracker = lazy(() => import('./pages/dashboard/InterventionTracker.jsx'))
const DataExplorer = lazy(() => import('./pages/dashboard/DataExplorer.jsx'))

function RouteLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-mist px-5 text-center" role="status">
      <p className="rounded-xl border border-line bg-white px-5 py-4 text-sm font-medium text-secondary shadow-card">Loading CIVIQ…</p>
    </main>
  )
}

export default function App() {
  return (
    <RouteErrorBoundary>
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/demo" element={<DemoAccess />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="issues" element={<IssueIntelligence />} />
            <Route path="root-cause" element={<RootCauseAnalysis />} />
            <Route path="actions" element={<ActionCentre />} />
            <Route path="interventions" element={<InterventionTracker />} />
            <Route path="data" element={<DataExplorer />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  )
}
