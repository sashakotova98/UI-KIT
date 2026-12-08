//Arrange — Act — Assert
import { render, screen } from '@testing-library/react'; //screen search for elements as a person searches them (by role and text)
import userEvent from '@testing-library/user-event'; //userEvent simulates user interactions with the UI (click, type, hover, etc.)
import { describe, it, expect, vi } from 'vitest';
import Button from './Button';
import styles from './Button.module.css'

//папка  поєднує всі тести для компонента Button
// describe('Button', () => { ... })

// it('опис', () => { ... } - це один конкретний тест

describe('Button', () => {
  it('renders the correct text, type, and styles by default primary', () => {
    render(<Button>Click me</Button>) //Arrange  "малює" кнопку у віртуальному браузері (jsdom)
    const button = screen.getByRole('button', { name: 'Click me' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(styles.button, styles.primary)
    expect(button.querySelector(`.${styles.playIcon}`)).not.toBeInTheDocument()
  })

  it('renders the correct text, type, and styles for secondary variant', () => {
    render(<Button variant="secondary">Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(styles.button, styles.secondary)
    expect(button.querySelector(`.${styles.playIcon}`)).not.toBeInTheDocument()
  })

  it('shows the play icon for primary-with-icon variant', () => {
    render(<Button variant="primary-with-icon">Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(styles.button, styles.primary)
    expect(button.querySelector(`.${styles.playIcon}`)).toBeInTheDocument()
  })

  it('shows the play icon for secondary-with-icon variant', () => {
    render(<Button variant="secondary-with-icon">Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass(styles.button, styles.secondary)
    expect(button.querySelector(`.${styles.playIcon}`)).toBeInTheDocument()
  })

  it('allows the icon to be hidden explicitly', () => {
    render(<Button variant="primary-with-icon" showCaret={false}>Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' })
    expect(button.querySelector(`.${styles.playIcon}`)).not.toBeInTheDocument()
  })

  it('supports a custom button type', () => {
    render(<Button type="submit">Submit</Button>)
    expect(screen.getByRole('button', { name: 'Submit' })).toHaveAttribute('type', 'submit')
  })

  it('calls onClick when enabled', async () => {
    const user = userEvent.setup() //userEvent.setup() створює об'єкт user, який дозволяє симулювати взаємодію користувача з елементами інтерфейсу
    const handleClick = vi.fn() //створює порожню шпигунську функцію, яка запам'ятовує всі виклики
    render(<Button onClick={handleClick}>Click me</Button>)

    await user.click(screen.getByRole('button', { name: 'Click me' }))

    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()
    render(<Button disabled onClick={handleClick}>Click me</Button>)
    const button = screen.getByRole('button', { name: 'Click me' }) //find the button element by its role and name

    expect(button).toBeDisabled()
    await user.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })
})