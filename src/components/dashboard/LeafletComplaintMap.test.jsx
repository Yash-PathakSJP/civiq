import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import LeafletComplaintMap from './LeafletComplaintMap.jsx'

const mapMocks = vi.hoisted(() => ({ tileLayerProps: null }))

vi.mock('leaflet', () => ({
  divIcon: (options) => options,
}))

vi.mock('react-leaflet', () => {
  const map = { flyTo: vi.fn() }
  return {
    MapContainer: ({ children }) => <div>{children}</div>,
    Marker: ({ children }) => <div>{children}</div>,
    Popup: ({ children }) => <div>{children}</div>,
    TileLayer: (props) => {
      mapMocks.tileLayerProps = props
      return null
    },
    useMap: () => map,
  }
})

describe('Leaflet tile failure fallback', () => {
  it('shows retry and locality actions after tile errors', () => {
    const clusters = [{ id: 'C-101', locality: 'Shastri Nagar', count: 4, title: 'Drain blockage', priority: 'High' }]
    const onOpenCluster = vi.fn()
    render(<LeafletComplaintMap clusters={clusters} location="Bhopal (all)" onOpenCluster={onOpenCluster} />)

    act(() => {
      mapMocks.tileLayerProps.eventHandlers.tileerror()
      mapMocks.tileLayerProps.eventHandlers.tileerror()
      mapMocks.tileLayerProps.eventHandlers.tileerror()
    })

    expect(screen.getByText('Map tiles are unavailable')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Shastri Nagar/ }))
    expect(onOpenCluster).toHaveBeenCalledWith('C-101')
    expect(screen.getByRole('button', { name: 'Retry map' })).toBeVisible()
  })
})
