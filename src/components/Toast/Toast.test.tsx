import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Toast from './Toast'
import styles from './Toast.module.css'

describe('Toast', () => {
  it('renders the message with status role and a close button', () => {
    render(<Toast message="Event deleted" onClose={vi.fn()} />)
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('Event deleted')
    expect(status.closest(`.${styles.toast}`)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close notification' })).toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()
    render(<Toast message="Event deleted" onClose={handleClose} />)
    await user.click(screen.getByRole('button', { name: 'Close notification' }))
    expect(handleClose).toHaveBeenCalledOnce()
  })
})
