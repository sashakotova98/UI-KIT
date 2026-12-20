import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Input from './Input'

describe('Input', () => {
  it('renders a text input connected to its label', () => {
    render(<Input label="Username" />)
    const input = screen.getByRole('textbox', { name: 'Username' })

    expect(input).toHaveAttribute('type', 'text')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows an asterisk on the label when required', () => {
    render(<Input label="Username" required />)
    const input = screen.getByLabelText('Username*')

    expect(input).toBeRequired()
  })

  it('updates value and calls onChange when typing', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Input label="Username" onChange={handleChange} />)
    const input = screen.getByRole('textbox', { name: 'Username' })

    await user.type(input, 'Sasha')

    expect(input).toHaveValue('Sasha')
    expect(handleChange).toHaveBeenCalledTimes(5)
  })

  it('renders error message and marks input as invalid', () => {
    render(<Input label="Username" error="Username is required" />)
    const input = screen.getByRole('textbox', { name: 'Username' })

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Username is required')
    expect(screen.getByText('Username is required')).toBeInTheDocument()
  })

  it('renders a password input hidden by default', () => {
    render(<Input label="Password" type="password" />)
    const input = screen.getByLabelText('Password')

    expect(input).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: 'Показати пароль' })).toBeInTheDocument()
  })

  it('shows the password when the visibility button is clicked', async () => {
    const user = userEvent.setup()
    render(<Input label="Password" type="password" />)
    const input = screen.getByLabelText('Password')
    const toggleButton = screen.getByRole('button', { name: 'Показати пароль' })

    await user.click(toggleButton)

    expect(input).toHaveAttribute('type', 'text')
    expect(toggleButton).toHaveAccessibleName('Сховати пароль')
  })

  it('hides the password when the hide button is clicked', async () => {
    const user = userEvent.setup()
    render(<Input label="Password" type="password" />)
    const input = screen.getByLabelText('Password')
    await user.click(screen.getByRole('button', { name: 'Показати пароль' }))
    const hideButton = screen.getByRole('button', { name: 'Сховати пароль' })

    await user.click(hideButton)

    expect(input).toHaveAttribute('type', 'password')
    expect(hideButton).toHaveAccessibleName('Показати пароль')
  })

  it('disables input and password visibility button when disabled', () => {
    render(<Input label="Password" type="password" disabled />)
    const input = screen.getByLabelText('Password')
    const toggleButton = screen.getByRole('button', { name: 'Показати пароль' })

    expect(input).toBeDisabled()
    expect(toggleButton).toBeDisabled()
  })

  it('does not toggle password visibility when disabled', async () => {
    const user = userEvent.setup()
    render(<Input label="Password" type="password" disabled />)
    const input = screen.getByLabelText('Password')
    const toggleButton = screen.getByRole('button', { name: 'Показати пароль' })

    await user.click(toggleButton)

    expect(input).toHaveAttribute('type', 'password')
  })

  it('uses custom id and applies custom className', () => {
    render(<Input label="Username" id="custom-id" className="custom-class" />)
    const input = screen.getByRole('textbox', { name: 'Username' })

    expect(input).toHaveAttribute('id', 'custom-id')
    expect(input).toHaveClass('custom-class')
  })
})
