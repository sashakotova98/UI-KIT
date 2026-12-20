import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Dropdown from './Dropdown'

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
]

describe('Dropdown', () => {
  it('renders closed with dropdown appearance and defaultValue', () => {
    render(<Dropdown label="Period" options={OPTIONS} defaultValue="week" />)
    const trigger = screen.getByRole('button', { name: 'Period Week' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger.closest('[data-appearance]')).toHaveAttribute('data-appearance', 'dropdown')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('opens the list when the trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<Dropdown label="Period" options={OPTIONS} defaultValue="week" />)
    const trigger = screen.getByRole('button', { name: 'Period Week' })

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('listbox', { name: 'Period' })).toBeInTheDocument()
  })

  it('selects an option, closes the list, and calls onValueChange', async () => {
    const user = userEvent.setup()
    const handleValueChange = vi.fn()
    render(
      <Dropdown
        label="Period"
        options={OPTIONS}
        defaultValue="week"
        defaultOpen
        onValueChange={handleValueChange}
      />,
    )
    const dayOption = screen.getByRole('option', { name: 'Day' })

    await user.click(dayOption)

    expect(handleValueChange).toHaveBeenCalledOnce()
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