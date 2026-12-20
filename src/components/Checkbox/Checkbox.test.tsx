import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Checkbox from './Checkbox'

describe('Checkbox', () => {
  it('renders an unchecked checkbox with label by default', () => {
    render(<Checkbox label="Check me" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })

    expect(checkbox).not.toBeChecked()
    expect(screen.getByText('Check me')).toBeInTheDocument()
  })

  it('renders unchecked without a label by default', () => {
    render(<Checkbox />)
    const checkbox = screen.getByRole('checkbox')

    expect(checkbox).not.toBeChecked()
    expect(checkbox).toHaveAccessibleName('')
    expect(screen.queryByText(/\S/)).not.toBeInTheDocument()
  })

  it('renders as checked when defaultChecked is true', () => {
    render(<Checkbox label="Check me" defaultChecked />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })

    expect(checkbox).toBeChecked()
  })

  it('checks an unchecked checkbox when clicked', async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Check me" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })

    await user.click(checkbox)

    expect(checkbox).toBeChecked()
  })

  it('unchecks a checked checkbox when clicked', async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Check me" defaultChecked />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })

    await user.click(checkbox)

    expect(checkbox).not.toBeChecked()
  })

  it('checks the checkbox and calls onChange when its label is clicked', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Checkbox label="Check me" onChange={handleChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    const label = screen.getByText('Check me')

    await user.click(label)

    expect(checkbox).toBeChecked()
    expect(handleChange).toHaveBeenCalledOnce()
  })

  it('unchecks the checkbox and calls onChange when its label is clicked', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Checkbox label="Check me" defaultChecked onChange={handleChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    const label = screen.getByText('Check me')

    await user.click(label)

    expect(checkbox).not.toBeChecked()
    expect(handleChange).toHaveBeenCalledOnce()
  })

  it('does not toggle or call onChange when disabled', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Checkbox label="Check me" disabled onChange={handleChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })

    await user.click(checkbox)

    expect(checkbox).toBeDisabled()
    expect(checkbox).not.toBeChecked()
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('applies custom className to the wrapper label', () => {
    render(<Checkbox label="Check me" className="custom-class" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })

    expect(checkbox.closest('label')).toHaveClass('custom-class')
  })

  it('forwards native input props', () => {
    render(<Checkbox label="Check me" name="notifications" value="enabled" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })

    expect(checkbox).toHaveAttribute('name', 'notifications')
    expect(checkbox).toHaveAttribute('value', 'enabled')
  })
})
