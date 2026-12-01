import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import RouteErrorBoundary from './components/RouteErrorBoundary.jsx'

function BrokenRoute() {
  throw new Error('render failed')
}

describe('application routes', () => {
  it('renders a useful 404 page for unknown paths', () => {
    render(
      <MemoryRouter initialEntries={['/not-a-civiq-route']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'CIVIQ home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Go to dashboard' })).toHaveAttribute('href', '/dashboard')
  })

  it('preserves the demo-to-dashboard navigation with lazy dashboard pages', async () => {
    render(
      <MemoryRouter initialEntries={['/demo']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Welcome to CIVIQ' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: /Continue as Demo Officer/ }))

    expect(await screen.findByRole('heading', { name: 'What needs your attention today?' })).toBeInTheDocument()
  })

  it('catches route rendering errors and provides recovery navigation', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <MemoryRouter initialEntries={['/broken']}>
        <RouteErrorBoundary>
          <BrokenRoute />
        </RouteErrorBoundary>
      </MemoryRouter>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('This page could not be loaded')
    expect(screen.getByRole('link', { name: 'CIVIQ home' })).toHaveAttribute('href', '/')
  })
})
