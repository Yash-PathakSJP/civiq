import { useEffect, useMemo, useState } from 'react'
import { divIcon } from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Map, RotateCcw, WifiOff } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { Btn } from './kit.jsx'

const BHOPAL = [23.2599, 77.4126]
const localityCenters = {
  'Shastri Nagar': [23.2325, 77.412],
  'MP Nagar': [23.2332, 77.4304],
  'Arera Colony': [23.2127, 77.4326],
  Kolar: [23.1693, 77.4231],
  Bairagarh: [23.286, 77.3485],
}

function MapViewport({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 0.45 })
  }, [center, map, zoom])
  return null
}

function FailureFallback({ clusters, onRetry, onOpenCluster }) {
  return (
    <div className="grid min-h-80 place-items-center bg-mist p-5 sm:p-8">
      <div className="w-full max-w-lg rounded-2xl border border-line bg-white p-5 text-center shadow-card sm:p-6">
        <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-amber-tint text-amber-dark"><WifiOff size={20} /></span>
        <p className="mt-3 text-sm font-bold text-navy">Map tiles are unavailable</p>
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-secondary">The basemap could not be reached. You can still inspect a problem group below or retry when your connection is ready.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {clusters.map((cluster) => (
            <button key={cluster.id} onClick={() => onOpenCluster(cluster.id)} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-xs font-medium text-navy transition hover:border-teal/40 hover:bg-teal-tint">
              <Map size={13} className="text-teal" />{cluster.locality} · {cluster.count}
            </button>
          ))}
          {clusters.length === 0 && <p className="rounded-lg bg-mist px-3 py-2 text-xs text-secondary">No problem groups match the current filters.</p>}
        </div>
        <Btn ghost className="mt-4" onClick={onRetry}><RotateCcw size={14} /> Retry map</Btn>
      </div>
    </div>
  )
}

export default function LeafletComplaintMap({ clusters, location, onOpenCluster }) {
  const [tileErrors, setTileErrors] = useState(0)
  const [tileLoaded, setTileLoaded] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const [retry, setRetry] = useState(0)
  const center = localityCenters[location] || BHOPAL
  const zoom = location === 'Bhopal (all)' ? 12 : 14
  const failed = tileErrors >= 3 || timedOut

  useEffect(() => {
    if (tileLoaded) return undefined
    const timer = window.setTimeout(() => {
      setTimedOut(true)
    }, 12000)
    return () => window.clearTimeout(timer)
  }, [retry, tileLoaded])

  const markers = useMemo(() => clusters.map((cluster) => {
    const centerForLocality = localityCenters[cluster.locality]
    if (!centerForLocality) return null
    const priority = ['High', 'Medium', 'Low'].includes(cluster.priority) ? cluster.priority.toLowerCase() : 'low'
    return {
      cluster,
      position: centerForLocality,
      icon: divIcon({
        className: 'civiq-marker-icon',
        html: `<span class="civiq-marker-pin civiq-marker-pin--${priority}" aria-hidden="true"></span>`,
        iconSize: [26, 30],
        iconAnchor: [13, 27],
        popupAnchor: [0, -25],
      }),
    }
  }), [clusters])

  if (failed) {
    return <FailureFallback clusters={clusters} onOpenCluster={onOpenCluster} onRetry={() => {
      setTileErrors(0)
      setTileLoaded(false)
      setTimedOut(false)
      setRetry((value) => value + 1)
    }} />
  }

  return (
    <div className="relative">
      <MapContainer
        center={center}
        zoom={zoom}
        minZoom={10}
        maxZoom={19}
        zoomControl
        scrollWheelZoom
        preferCanvas
        className="civiq-leaflet-map"
        aria-label="Interactive map of approximate civic complaint localities in Bhopal"
      >
        <MapViewport center={center} zoom={zoom} />
        <TileLayer
          key={retry}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          keepBuffer={2}
          updateWhenIdle
          eventHandlers={{
            tileerror: () => setTileErrors((count) => count + 1),
            tileload: () => { setTileLoaded(true); setTimedOut(false) },
          }}
        />
        {markers.map((item) => item && (
          <Marker key={item.cluster.id} position={item.position} icon={item.icon} title={`${item.cluster.locality}: ${item.cluster.count} complaints`} alt={`${item.cluster.locality} complaint group marker`}>
            <Popup>
              <div className="min-w-40">
                <p className="font-semibold text-navy">{item.cluster.title}</p>
                <p className="mt-1 text-xs text-slate-600">{item.cluster.locality}, {item.cluster.area}</p>
                <p className="mt-1 text-xs text-slate-600">{item.cluster.count} similar · {item.cluster.openCount} open</p>
                <p className="mt-1 text-[10px] font-semibold text-slate-500">{item.cluster.category} · {item.cluster.priority} priority</p>
                <button onClick={() => onOpenCluster(item.cluster.id)} className="mt-2 text-xs font-semibold text-teal hover:underline">Open problem group</button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <div className="pointer-events-none absolute bottom-3 left-3 z-[500] rounded-lg border border-line bg-white px-2.5 py-1.5 text-[10px] font-medium text-secondary shadow-sm">
        Approximate locality centres · sample data
      </div>
    </div>
  )
}
