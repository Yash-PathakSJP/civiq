import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { DemoProvider } from '../../context/DemoDataContext.jsx'
import ComplaintMapPanel from './ComplaintMapPanel.jsx'

const mapMocks = vi.hoisted(() => ({ mounted: vi.fn() }))

vi.mock('./LeafletComplaintMap.jsx', () => ({
  default: function MockLeafletComplaintMap() {
    mapMocks.mounted()
    return <div>Interactive map loaded</div>
  },
}))

describe('on-demand complaint map', () => {
  it('loads the map component only after the user requests it', async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DemoProvider>
          <ComplaintMapPanel />
        </DemoProvider>
      </MemoryRouter>,
    )

    expect(mapMocks.mounted).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Load interactive map' }))

    expect(await screen.findByText('Interactive map loaded')).toBeInTheDocument()
    expect(mapMocks.mounted).toHaveBeenCalledTimes(1)
  })
})
