import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Link from './Link'
import styles from './Link.module.css'

describe('Link', () => {
  it('renders an enabled link with href and default styles', () => {
    render(<Link href="https://example.com">Click me</Link>)
    const link = screen.getByRole('link', { name: 'Click me' })
    expect(link).toHaveAttribute('href', 'https://example.com')
    expect(link).toHaveClass(styles.link)
    expect(link).not.toHaveAttribute('aria-disabled')
    expect(link).not.toHaveAttribute('tabindex')
  })

  it('calls onClick when enabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Link href="#section" onClick={handleClick}>Click me</Link>)
    const link = screen.getByRole('link', { name: 'Click me' })
    await user.click(link)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders a disabled link without href and does not call onClick', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Link href="#section" disabled onClick={handleClick}>Click me</Link>)
    const link = screen.getByRole('link', { name: 'Click me' })
    expect(link).not.toHaveAttribute('href')
    expect(link).toHaveAttribute('aria-disabled', 'true')
    expect(link).toHaveAttribute('tabindex', '-1')
    await user.click(link)
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('merges custom className with link styles', () => {
    render(<Link href="/about" className="custom-link">About</Link>)
    const link = screen.getByRole('link', { name: 'About' })
    expect(link).toHaveClass(styles.link, 'custom-link')
  })
})
