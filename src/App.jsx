import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import DemoAccess from './pages/DemoAccess.jsx'
import DashboardLayout from './components/dashboard/Layout.jsx'
import Overview from './pages/dashboard/Overview.jsx'
import IssueIntelligence from './pages/dashboard/IssueIntelligence.jsx'
import RootCauseAnalysis from './pages/dashboard/RootCauseAnalysis.jsx'
import ActionCentre from './pages/dashboard/ActionCentre.jsx'
import InterventionTracker from './pages/dashboard/InterventionTracker.jsx'
import DataExplorer from './pages/dashboard/DataExplorer.jsx'
export default function App() {
  return (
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
    </Routes>
  )
}
