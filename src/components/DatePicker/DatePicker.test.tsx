import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, it, expect, vi } from 'vitest'
import DatePicker from './DatePicker'

describe('DatePicker', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the month of defaultValue with the initial date selected', () => {
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    expect(screen.getByRole('heading', { name: 'December 2026' })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'December 2026' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /December 8, 2026/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /December 15, 2026/ })).toHaveAttribute('aria-pressed', 'false')
  })

  it('renders the current month with no date selected by default', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 4, 15))
    render(<DatePicker />)

    expect(screen.getByRole('heading', { name: 'May 2026' })).toBeInTheDocument()
    const table = screen.getByRole('table', { name: 'May 2026' })
    for (const button of within(table).getAllByRole('button')) {
      expect(button).toHaveAttribute('aria-pressed', 'false')
    }
  })

  it('selects a day and calls onDateChange with the selected date', async () => {
    const user = userEvent.setup()
    const handleDateChange = vi.fn()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} onDateChange={handleDateChange} />)
    const dayButton = screen.getByRole('button', { name: /December 15, 2026/ })
    await user.click(dayButton)
    expect(dayButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /December 8, 2026/ })).toHaveAttribute('aria-pressed', 'false')
    expect(handleDateChange).toHaveBeenCalledWith(new Date(2026, 11, 15))
  })

  it('navigates to the previous month when Previous month is clicked', async () => {
    const user = userEvent.setup()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const prevButton = screen.getByRole('button', { name: 'Previous month' })

    await user.click(prevButton)

    expect(screen.getByRole('heading', { name: 'November 2026' })).toBeInTheDocument()
  })

  it('navigates to the next month across the year boundary when Next month is clicked', async () => {
    const user = userEvent.setup()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const nextButton = screen.getByRole('button', { name: 'Next month' })

    await user.click(nextButton)

    expect(screen.getByRole('heading', { name: 'January 2027' })).toBeInTheDocument()
  })

  it('does not mark the same day number as selected in another month', async () => {
    const user = userEvent.setup()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const prevButton = screen.getByRole('button', { name: 'Previous month' })

    await user.click(prevButton)

    expect(screen.getByRole('button', { name: /November 8, 2026/ })).toHaveAttribute('aria-pressed', 'false')
  })

  it('keeps the selected date when returning to its month', async () => {
    const user = userEvent.setup()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const prevButton = screen.getByRole('button', { name: 'Previous month' })
    const nextButton = screen.getByRole('button', { name: 'Next month' })
    await user.click(prevButton)

    await user.click(nextButton)

    expect(screen.getByRole('button', { name: /December 8, 2026/ })).toHaveAttribute('aria-pressed', 'true')
  })

  it('renders outside-month days as non-interactive elements', () => {
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const table = screen.getByRole('table', { name: 'December 2026' })

    expect(within(table).getAllByRole('cell')).toHaveLength(42)
    expect(within(table).getAllByRole('button')).toHaveLength(31)
  })

  it('does not call onDateChange when navigating between months', async () => {
    const user = userEvent.setup()
    const handleDateChange = vi.fn()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} onDateChange={handleDateChange} />,)
    await user.click(screen.getByRole('button', { name: 'Previous month' }))
    expect(handleDateChange).not.toHaveBeenCalled()
  })
})