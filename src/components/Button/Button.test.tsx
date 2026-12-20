import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('renders a primary button without icon by default', () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })

    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-variant', 'primary')
    expect(screen.queryByTestId('button-caret')).not.toBeInTheDocument()
  })

  it('renders a secondary button without icon', () => {
    render(<Button variant="secondary">Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })

    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-variant', 'secondary')
    expect(screen.queryByTestId('button-caret')).not.toBeInTheDocument()
  })

  it('shows the caret icon for primary-with-icon variant', () => {
    render(<Button variant="primary-with-icon">Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })

    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-variant', 'primary')
    expect(screen.getByTestId('button-caret')).toBeInTheDocument()
  })

  it('shows the caret icon for secondary-with-icon variant', () => {
    render(<Button variant="secondary-with-icon">Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })

    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-variant', 'secondary')
    expect(screen.getByTestId('button-caret')).toBeInTheDocument()
  })

  it('allows the icon to be hidden explicitly', () => {
    render(<Button variant="primary-with-icon" showCaret={false}>Click me</Button>)

    expect(screen.queryByTestId('button-caret')).not.toBeInTheDocument()
  })

  it('supports a custom button type', () => {
    render(<Button type="submit">Submit</Button>)
    const button = screen.getByRole('button', { name: 'Submit' })

    expect(button).toHaveAttribute('type', 'submit')
  })

  it('calls onClick when enabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })

    await user.click(button)

    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Button disabled onClick={handleClick}>Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })

    await user.click(button)

    expect(button).toBeDisabled()
    expect(handleClick).not.toHaveBeenCalled()
  })
})
