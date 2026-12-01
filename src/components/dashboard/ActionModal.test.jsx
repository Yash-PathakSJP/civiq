import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { DemoProvider } from '../../context/DemoDataContext.jsx'
import ActionModal from './ActionModal.jsx'

function renderActionModal() {
  const onClose = vi.fn()
  render(
    <DemoProvider>
      <ActionModal id="A-201" onClose={onClose} />
    </DemoProvider>,
  )
  return onClose
}

describe('action details and notes', () => {
  it('rejects whitespace-only notes and saves trimmed notes', () => {
    renderActionModal()
    const note = screen.getByRole('textbox', { name: 'Add a demo note' })

    fireEvent.change(note, { target: { value: '   ' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add note' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a note before adding it.')
    expect(note).toHaveAttribute('aria-invalid', 'true')

    fireEvent.change(note, { target: { value: '  Inspected the drain  ' } })
    fireEvent.click(screen.getByRole('button', { name: 'Add note' }))
    expect(screen.getByText('Inspected the drain')).toBeInTheDocument()
    expect(screen.getByText('1 saved')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('updates the action status using the existing local demo state', () => {
    renderActionModal()

    fireEvent.click(screen.getByRole('button', { name: 'In Progress' }))

    expect(screen.getAllByText('In Progress')).toHaveLength(2)
  })
})
