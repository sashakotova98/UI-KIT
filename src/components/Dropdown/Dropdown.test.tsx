import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeAll } from 'vitest'
import Dropdown from './Dropdown'

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
]

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
})

describe('Dropdown', () => {
  it('renders closed with dropdown appearance and defaultValue', () => {
    render(<Dropdown label="Period" options={OPTIONS} defaultValue="week" />)
    const trigger = screen.getByRole('button', { name: 'Period Week' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger.closest('[data-appearance]')).toHaveAttribute('data-appearance', 'dropdown')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('opens the list, selects an option, and calls onValueChange', async () => {
    const user = userEvent.setup()
    const handleValueChange = vi.fn()
    render(
      <Dropdown
        label="Period"
        options={OPTIONS}
        defaultValue="week"
        onValueChange={handleValueChange}
      />,
    )
    const trigger = screen.getByRole('button', { name: 'Period Week' })
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('listbox', { name: 'Period' })).toBeInTheDocument()
    await user.click(screen.getByRole('option', { name: 'Day' }))
    expect(handleValueChange).toHaveBeenCalledWith('day')
    expect(screen.getByRole('button', { name: 'Period Day' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('renders expanded with placeholder when defaultValue is omitted', () => {
    render(<Dropdown label="Period" options={OPTIONS} defaultOpen />)
    expect(screen.getByRole('button', { name: 'Period Select an option' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('listbox', { name: 'Period' })).toBeInTheDocument()
  })
})