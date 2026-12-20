import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import SelectMenu from './SelectMenu'

const OPTIONS = [
  { value: '12:00', label: '12:00 pm' },
  { value: '12:15', label: '12:15 pm' },
  { value: '12:30', label: '12:30 pm' },
]

describe('SelectMenu', () => {
  it('renders closed with placeholder and field appearance by default', () => {
    render(<SelectMenu label="Time" options={OPTIONS} />)
    const trigger = screen.getByRole('button', { name: 'Time Select an option' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger.closest('[data-appearance]')).toHaveAttribute('data-appearance', 'field')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('renders the selected option label when defaultValue is provided', () => {
    render(<SelectMenu label="Time" options={OPTIONS} defaultValue="12:30" defaultOpen />)
    const trigger = screen.getByRole('button', { name: 'Time 12:30 pm' })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('listbox', { name: 'Time' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: '12:30 pm' })).toHaveAttribute('aria-selected', 'true')
  })

  it('opens the listbox when the trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<SelectMenu label="Time" options={OPTIONS} defaultValue="12:15" />)
    const trigger = screen.getByRole('button', { name: 'Time 12:15 pm' })

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('listbox', { name: 'Time' })).toBeInTheDocument()
  })

  it('selects an option, closes the menu, restores focus, and calls onValueChange', async () => {
    const user = userEvent.setup()
    const handleValueChange = vi.fn()
    render(
      <SelectMenu
        label="Time"
        options={OPTIONS}
        defaultValue="12:15"
        defaultOpen
        onValueChange={handleValueChange}
      />,
    )
    const option = screen.getByRole('option', { name: '12:00 pm' })

    await user.click(option)

    const updatedTrigger = screen.getByRole('button', { name: 'Time 12:00 pm' })
    expect(handleValueChange).toHaveBeenCalledOnce()
    expect(handleValueChange).toHaveBeenCalledWith('12:00')
    expect(updatedTrigger).toHaveAttribute('aria-expanded', 'false')
    expect(updatedTrigger).toHaveFocus()
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('closes the menu and restores focus on Escape key press', async () => {
    const user = userEvent.setup()
    render(<SelectMenu label="Time" options={OPTIONS} />)
    const trigger = screen.getByRole('button', { name: 'Time Select an option' })
    await user.click(trigger)

    await user.keyboard('{Escape}')

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('opens the listbox when ArrowDown is pressed on the focused trigger', async () => {
    const user = userEvent.setup()
    render(<SelectMenu label="Time" options={OPTIONS} />)
    await user.tab()

    await user.keyboard('{ArrowDown}')

    expect(screen.getByRole('listbox', { name: 'Time' })).toBeInTheDocument()
  })

  it('navigates options and selects with keyboard', async () => {
    const user = userEvent.setup()
    const handleValueChange = vi.fn()
    render(<SelectMenu label="Time" options={OPTIONS} onValueChange={handleValueChange} />)
    await user.tab()
    await user.keyboard('{ArrowDown}')

    await user.keyboard('{ArrowDown}{Enter}')

    expect(handleValueChange).toHaveBeenCalledOnce()
    expect(handleValueChange).toHaveBeenCalledWith('12:15')
    expect(screen.getByRole('button', { name: 'Time 12:15 pm' })).toHaveFocus()
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('closes the menu when clicking outside', async () => {
    const user = userEvent.setup()
    render(
      <>
        <SelectMenu label="Time" options={OPTIONS} />
        <button type="button">Outside</button>
      </>,
    )
    await user.click(screen.getByRole('button', { name: 'Time Select an option' }))
    const outsideButton = screen.getByRole('button', { name: 'Outside' })

    await user.click(outsideButton)

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('disables trigger and stays closed when options are empty', () => {
    render(<SelectMenu label="Time" options={[]} defaultOpen />)
    const trigger = screen.getByRole('button', { name: 'Time Select an option' })
    expect(trigger).toBeDisabled()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})