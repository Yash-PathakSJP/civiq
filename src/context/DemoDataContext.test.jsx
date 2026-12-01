import { describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { useDemo } from './DemoDataContext.jsx'

function ContextConsumer() {
  useDemo()
  return null
}

describe('useDemo', () => {
  it('explains when a consumer is rendered outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<ContextConsumer />)).toThrow('useDemo must be used within a DemoProvider')
  })
})
