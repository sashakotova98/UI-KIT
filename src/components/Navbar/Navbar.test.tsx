import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import ThemeProvider from '../../theme/ThemeProvider'
import Navbar from './Navbar'

describe('Navbar', () => {
  it('renders the title and theme switch in light mode by default', () => {
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>,
    )
    expect(screen.getByRole('heading', { name: 'UI Kit' })).toBeInTheDocument()
    const themeSwitch = screen.getByRole('switch', { name: 'Тёмная тема' })
    expect(themeSwitch).toHaveAttribute('aria-checked', 'false')
    expect(themeSwitch.closest('[data-theme]')).toHaveAttribute('data-theme', 'light')
  })

  it('toggles between light and dark theme when the switch is clicked', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>,
    )
    const themeSwitch = screen.getByRole('switch', { name: 'Тёмная тема' })

    await user.click(themeSwitch)
    expect(themeSwitch).toHaveAttribute('aria-checked', 'true')
    expect(themeSwitch.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')

    await user.click(themeSwitch)
    expect(themeSwitch).toHaveAttribute('aria-checked', 'false')
    expect(themeSwitch.closest('[data-theme]')).toHaveAttribute('data-theme', 'light')
  })
})
