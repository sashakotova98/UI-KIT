import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Textarea from './Textarea'

describe('Textarea', () => {
  it('renders a textarea connected to its label with default rows', () => {
    render(<Textarea label="Description" placeholder="Enter a description" />)
    const textarea = screen.getByRole('textbox', { name: 'Description' })

    expect(textarea).toHaveAttribute('rows', '4')
    expect(textarea).toHaveAttribute('placeholder', 'Enter a description')
  })

  it('shows an asterisk on the label when required', () => {
    render(<Textarea label="Description" required />)
    const textarea = screen.getByLabelText('Description*')
    expect(textarea).toBeRequired()
  })

  it('updates value and calls onChange when typing', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Textarea label="Description" onChange={handleChange} />)
    const textarea = screen.getByRole('textbox', { name: 'Description' })
    await user.type(textarea, 'Hello')
    expect(textarea).toHaveValue('Hello')
    expect(handleChange).toHaveBeenCalledTimes(5)
  })

  it('does not allow typing when disabled', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    render(<Textarea label="Description" disabled onChange={handleChange} />)
    const textarea = screen.getByRole('textbox', { name: 'Description' })

    await user.type(textarea, 'Hello')

    expect(textarea).toBeDisabled()
    expect(textarea).toHaveValue('')
    expect(handleChange).not.toHaveBeenCalled()
  })

  it('uses custom id, rows, and applies custom className', () => {
    render(<Textarea label="Notes" id="notes-field" rows={6} className="custom-textarea" />)
    const textarea = screen.getByRole('textbox', { name: 'Notes' })

    expect(textarea).toHaveAttribute('id', 'notes-field')
    expect(textarea).toHaveAttribute('rows', '6')
    expect(textarea).toHaveClass('custom-textarea')
  })
})
