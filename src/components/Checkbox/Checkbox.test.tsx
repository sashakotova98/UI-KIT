import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Checkbox from './Checkbox'
import styles from './Checkbox.module.css'

describe('Checkbox', () => {

  it('renders an unchecked checkbox with label by default', () => {
    render(<Checkbox label="Check me" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    expect(checkbox).not.toBeChecked()
    expect(checkbox).toHaveClass(styles.checkbox)
  })

  it('renders unchecked without a label by default', () => {
    render(<Checkbox />)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
    expect(checkbox.closest('label')?.querySelector('span')).toBeNull()
  })

  it('renders as checked when defaultChecked is true', () => {
    render(<Checkbox label="Check me" defaultChecked />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    expect(checkbox).toBeChecked()
  })

  it('toggles when clicked', async () => {
    const user = userEvent.setup()
    render(<Checkbox label="Check me" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    expect(checkbox).not.toBeChecked()
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })

  it('toggles when its label is clicked', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Checkbox label="Check me" onChange={handleChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    const label = screen.getByText('Check me')
    await user.click(label)
    expect(checkbox).toBeChecked()
    expect(handleChange).toHaveBeenCalledTimes(1)
    await user.click(label)
    expect(checkbox).not.toBeChecked()
    expect(handleChange).toHaveBeenCalledTimes(2)
  })

  it('does not toggle or call onChange when disabled', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Checkbox label="Check me" disabled onChange={handleChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    expect(checkbox).toBeDisabled()
    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('merges custom className with label styles', () => {
    render(<Checkbox label="Check me" className="custom-class" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    expect(checkbox.closest('label')).toHaveClass(styles.label, 'custom-class')
  })

  // якщо переписати тест на перевірку пропсів, то можна перевірити чи передані пропси до інпуту 
  it('forwards native input props', () => {
    render(<Checkbox label="Check me" name="notifications" value="enabled" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Check me' })
    expect(checkbox).toHaveAttribute('name', 'notifications')
    expect(checkbox).toHaveAttribute('value', 'enabled')
  })

})