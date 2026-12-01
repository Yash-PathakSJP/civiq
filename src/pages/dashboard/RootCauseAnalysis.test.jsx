import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, act } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { DemoProvider } from '../../context/DemoDataContext.jsx'
import RootCauseAnalysis from './RootCauseAnalysis.jsx'

function renderRootCause(initialEntry) {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={[initialEntry]}>
      <DemoProvider>
        <Routes>
          <Route path="/dashboard/root-cause" element={<RootCauseAnalysis />} />
        </Routes>
      </DemoProvider>
    </MemoryRouter>,
  )
}

afterEach(() => {
  vi.useRealTimers()
})

describe('root-cause group selection and analysis', () => {
  it('shows an explicit unavailable state for an invalid group ID', () => {
    renderRootCause('/dashboard/root-cause?c=unknown')

    expect(screen.getByRole('alert')).toHaveTextContent('selected group does not exist')
    expect(screen.queryByRole('heading', { name: 'Recurring Drainage Blockage' })).not.toBeInTheDocument()
  })

  it('cancels the old group timer and only completes the currently selected analysis', () => {
    vi.useFakeTimers()
    renderRootCause('/dashboard/root-cause?c=C-101')

    fireEvent.click(screen.getByRole('button', { name: 'Why does this keep happening?' }))
    expect(screen.getByRole('status')).toHaveTextContent('Preparing demo analysis')

    fireEvent.change(screen.getByLabelText('Switch group'), { target: { value: 'C-102' } })
    expect(screen.getByRole('heading', { name: 'Water Supply Quality Concern' })).toBeInTheDocument()

    act(() => vi.advanceTimersByTime(1200))
    expect(screen.getByText(/Press the button to see possible causes/)).toBeInTheDocument()
    expect(screen.queryByText('Demo analysis, not from a live AI model.')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Why does this keep happening?' }))
    act(() => vi.advanceTimersByTime(1200))
    expect(screen.getByText('Demo analysis, not from a live AI model. These are possible causes to verify, not confirmed findings.')).toBeInTheDocument()
  })

  it('clears the pending analysis timeout when unmounted', () => {
    vi.useFakeTimers()
    const view = renderRootCause('/dashboard/root-cause?c=C-101')

    fireEvent.click(screen.getByRole('button', { name: 'Why does this keep happening?' }))
    expect(vi.getTimerCount()).toBe(1)

    view.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
