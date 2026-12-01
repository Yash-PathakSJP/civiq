import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import RouteErrorBoundary from './components/RouteErrorBoundary.jsx'

function BrokenRoute() {
  throw new Error('render failed')
}

describe('application routes', () => {
  it('lets visitors explore the live demo dataset from the landing-page hotspot story', async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /The issue isn’t the ticket/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /MP Nagar/ }))
    expect(screen.getByRole('heading', { name: 'Water Supply Quality Concern' })).toBeInTheDocument()
    expect(screen.getByText('Four reports in 15 days, all open')).toBeInTheDocument()
  })

  it('renders a useful 404 page for unknown paths', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/not-a-civiq-route']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'CIVIQ home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Go to dashboard' })).toHaveAttribute('href', '/dashboard')
  })

  it('preserves the demo-to-dashboard navigation with lazy dashboard pages', async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/demo']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Welcome to CIVIQ' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: /Continue as Demo Officer/ }))

    expect(await screen.findByRole('heading', { name: 'What needs your attention today?' })).toBeInTheDocument()
  })

  it('searches matching problem groups and opens their root-cause analysis', async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/dashboard']}>
        <App />
      </MemoryRouter>,
    )

    await screen.findByRole('heading', { name: 'What needs your attention today?' })
    const complaintMetric = screen.getByText('Complaints grouped').parentElement.querySelector('[data-display]')
    const openMetric = screen.getByText('Still open').parentElement.querySelector('[data-display]')
    expect(complaintMetric).toHaveTextContent('29')
    expect(openMetric).toHaveTextContent('8')

    fireEvent.change(screen.getByRole('textbox', { name: 'Search' }), { target: { value: 'Kolar' } })
    expect(complaintMetric).toHaveTextContent('7')
    expect(openMetric).toHaveTextContent('1')
    expect(screen.getByRole('heading', { name: 'Solid Waste Overflow' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Recurring Drainage Blockage' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /See all 7 complaints and why this keeps happening/ }))
    expect(await screen.findByRole('heading', { name: 'Solid Waste Overflow' })).toBeInTheDocument()
  })

  it('catches route rendering errors and provides recovery navigation', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }} initialEntries={['/broken']}>
        <RouteErrorBoundary>
          <BrokenRoute />
        </RouteErrorBoundary>
      </MemoryRouter>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('This page could not be loaded')
    expect(screen.getByRole('link', { name: 'CIVIQ home' })).toHaveAttribute('href', '/')
  })
})
