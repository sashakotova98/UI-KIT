import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import DatePicker from './DatePicker'
import styles from './DatePicker.module.css'

describe('DatePicker', () => {
  it('renders the month of defaultValue with the initial date selected', () => {
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    expect(screen.getByRole('heading', { name: 'December 2026' })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'December 2026' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /December 8, 2026/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /December 15, 2026/ })).toHaveAttribute('aria-pressed', 'false')
  })

  it('renders the current month with no date selected by default', () => {
    render(<DatePicker />)
    const currentMonth = new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })
    expect(screen.getByRole('heading', { name: currentMonth })).toBeInTheDocument()
    const table = screen.getByRole('table', { name: currentMonth })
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

  it('navigates to the previous and next months', async () => {
    const user = userEvent.setup()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const prevButton = screen.getByRole('button', { name: 'Previous month' })
    const nextButton = screen.getByRole('button', { name: 'Next month' })
    await user.click(prevButton)
    expect(screen.getByRole('heading', { name: 'November 2026' })).toBeInTheDocument()
    await user.click(nextButton)
    await user.click(nextButton)
    expect(screen.getByRole('heading', { name: 'January 2027' })).toBeInTheDocument()
  })

  it('keeps the selected date when switching months and returning', async () => {
    const user = userEvent.setup()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const prevButton = screen.getByRole('button', { name: 'Previous month' })
    const nextButton = screen.getByRole('button', { name: 'Next month' })
    await user.click(prevButton)
    expect(screen.getByRole('button', { name: /November 8, 2026/ })).toHaveAttribute('aria-pressed', 'false')
    await user.click(nextButton)
    expect(screen.getByRole('button', { name: /December 8, 2026/ })).toHaveAttribute('aria-pressed', 'true')
  })

  it('renders outside-month days as non-interactive elements', () => {
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} />)
    const table = screen.getByRole('table', { name: 'December 2026' })
    expect(within(table).getAllByRole('button')).toHaveLength(31)
    expect(table.querySelectorAll(`span.${styles.outside}`)).toHaveLength(11)
  })

  it('does not call onDateChange when navigating between months', async () => {
    const user = userEvent.setup()
    const handleDateChange = vi.fn()
    render(<DatePicker defaultValue={new Date(2026, 11, 8)} onDateChange={handleDateChange} />,)
    await user.click(screen.getByRole('button', { name: 'Previous month' }))
    expect(handleDateChange).not.toHaveBeenCalled()
  })
})