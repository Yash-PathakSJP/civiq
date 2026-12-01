import { lazy, Suspense, useState } from 'react'
import { Loader2, Map } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useDemo } from '../../context/DemoDataContext.jsx'
import { Btn, Card } from './kit.jsx'
import MapIllustration from '../illustrations/MapIllustration.jsx'

const LeafletComplaintMap = lazy(() => import('./LeafletComplaintMap.jsx'))

export default function ComplaintMapPanel() {
  const { clusters, loc, setLoc, visK } = useDemo()
  const [mapRequested, setMapRequested] = useState(false)
  const navigate = useNavigate()
  const localities = ['Bhopal (all)', ...new Set(clusters.map((cluster) => cluster.locality))]
  const visibleClusters = visK(clusters)

  return (
    <Card className="overflow-hidden !p-0">
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.15em] text-teal">Location overview</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-navy">Complaint locations</h2>
          <p className="mt-1 max-w-prose text-xs leading-relaxed text-secondary">Explore approximate locality centres for synthetic complaint groups.</p>
        </div>
        <label className="w-full text-xs font-semibold text-secondary sm:w-48">
          <span className="mb-1.5 block text-navy">Choose an area</span>
          <select value={loc} onChange={(event) => setLoc(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15">
            {localities.map((locality) => <option key={locality} value={locality}>{locality}</option>)}
          </select>
        </label>
      </div>

      <div className="border-t border-slate-100">
        {!mapRequested && (
          <div className="grid min-h-[220px] sm:grid-cols-[1.05fr_.95fr]">
            <div className="flex items-center p-5 sm:p-6">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-teal-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-teal-dark"><Map size={12} /> On-demand map</span>
                <p className="text-sm font-bold text-navy">Explore complaint locations</p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-secondary">Load map tiles only when needed. Pins mark approximate locality centres, not individual addresses.</p>
                <Btn className="mt-4" onClick={() => setMapRequested(true)}><Map size={15} /> Load interactive map</Btn>
              </div>
            </div>
            <div className="relative min-h-[170px] overflow-hidden border-t border-line bg-mist sm:border-l sm:border-t-0">
              <MapIllustration className="absolute inset-0 h-full w-full object-cover opacity-75" />
              <span className="absolute bottom-3 left-3 rounded-lg border border-line bg-white px-2.5 py-1.5 text-[10px] font-medium text-secondary shadow-sm">Bhopal · synthetic sample data</span>
            </div>
          </div>
        )}

        {mapRequested && (
          <Suspense fallback={
            <div className="grid min-h-80 place-items-center bg-mist p-5" role="status">
              <div className="max-w-sm text-center">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-teal-tint text-teal"><Loader2 size={20} className="animate-spin" /></span>
                <p className="mt-3 text-sm font-semibold text-navy">Preparing the interactive map</p>
                <p className="mt-1 text-xs leading-relaxed text-secondary">The map loads only after you request it. Tiles may take a moment on slower connections.</p>
              </div>
            </div>
          }>
            <LeafletComplaintMap
              clusters={visibleClusters}
              location={loc}
              onOpenCluster={(id) => navigate(`/dashboard/root-cause?c=${id}`)}
            />
          </Suspense>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-3 text-[11px] text-secondary sm:px-6">
        <span>Markers show approximate locality centres, not complaint addresses.</span>
        <span>{visibleClusters.length} groups shown</span>
      </div>
    </Card>
  )
}
