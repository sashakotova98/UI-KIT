import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeAll, beforeEach } from 'vitest'
import Modal from './Modal'
import { ModalContent } from '../..'

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.open = true
  })
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.open = false
  })
})

beforeEach(() => {
  vi.clearAllMocks()
})

describe('Modal', () => {

  it('opens the dialog and renders title and content when isOpen is true', () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Test Modal">
        Modal Content
      </Modal>,
    )
    const dialog = screen.getByRole('dialog', { name: 'Test Modal' })
    expect(HTMLDialogElement.prototype.showModal).toHaveBeenCalledOnce()
    expect(dialog).toHaveAttribute('open')
    expect(screen.getByText('Modal Content')).toBeInTheDocument()
  })

  it('stays closed when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()} title="Test Modal">
        Modal Content
      </Modal>,
    )
    expect(HTMLDialogElement.prototype.showModal).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes the dialog when isOpen changes to false', () => {
    const { rerender } = render(
      <Modal isOpen onClose={vi.fn()} title="Test Modal">
        Modal Content
      </Modal>,
    )
    rerender(
      <Modal isOpen={false} onClose={vi.fn()} title="Test Modal">
        Modal Content
      </Modal>,
    )
    expect(HTMLDialogElement.prototype.close).toHaveBeenCalledOnce()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()
    render(
      <Modal isOpen onClose={handleClose} title="Test Modal">
        Modal Content
      </Modal>,
    )
    const closeButton = screen.getByRole('button', { name: 'Close' })
    await user.click(closeButton)
    expect(handleClose).toHaveBeenCalledOnce()
  })

  it('prevents default and calls onClose on cancel event', () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen onClose={handleClose} title="Test Modal">
        Modal Content
      </Modal>,
    )
    const dialog = screen.getByRole('dialog', { name: 'Test Modal' })
    const cancelEvent = new Event('cancel', { cancelable: true })
    fireEvent(dialog, cancelEvent)
    expect(cancelEvent.defaultPrevented).toBe(true)
    expect(handleClose).toHaveBeenCalledOnce()
  })

  it('renders ModalContent without a close button when onClose is omitted', () => {
    render(<ModalContent title="Static Modal">Preview body</ModalContent>)
    expect(screen.getByRole('heading', { name: 'Static Modal' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()
  })
})