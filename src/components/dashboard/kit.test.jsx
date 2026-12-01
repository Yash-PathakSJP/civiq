import { describe, expect, it, vi } from 'vitest'
import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { Modal, Table } from './kit.jsx'

describe('dashboard table actions', () => {
  it('provides a keyboard-operable semantic action and prevents nested click duplication', () => {
    const onRow = vi.fn()
    const row = { id: 'GR-1', title: 'Drain blockage' }
    render(
      <Table
        rows={[row]}
        onRow={onRow}
        rowActionText="View"
        rowActionLabel="View complaint"
        cols={[
          ['Issue', (record) => record.title],
          ['Inline control', () => <button type="button">Inline action</button>],
        ]}
      />,
    )

    const action = screen.getByRole('button', { name: 'View complaint GR-1' })
    expect(action).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: 'Inline action' }))
    expect(onRow).not.toHaveBeenCalled()

    fireEvent.click(action)
    expect(onRow).toHaveBeenCalledTimes(1)
    expect(onRow).toHaveBeenCalledWith(row)
  })
})

describe('dashboard modal accessibility', () => {
  it('focuses into the dialog, contains keyboard focus, closes on Escape, and restores focus', () => {
    function Harness() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>Open modal</button>
          {open && <Modal title="Details" onClose={() => setOpen(false)}><button type="button">Last action</button></Modal>}
        </>
      )
    }

    render(<Harness />)
    const trigger = screen.getByRole('button', { name: 'Open modal' })
    trigger.focus()
    fireEvent.click(trigger)

    const dialog = screen.getByRole('dialog', { name: 'Details' })
    const close = screen.getByRole('button', { name: 'Close' })
    const lastAction = screen.getByRole('button', { name: 'Last action' })
    expect(document.activeElement).toBe(close)

    fireEvent.keyDown(close, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(lastAction)
    fireEvent.keyDown(lastAction, { key: 'Tab' })
    expect(document.activeElement).toBe(close)

    fireEvent.keyDown(close, { key: 'Escape' })
    expect(dialog).not.toBeInTheDocument()
    expect(document.activeElement).toBe(trigger)
  })
})
