import type { ComponentPropsWithoutRef } from 'react'
import styles from './Button.module.css'
import { BUTTON_VARIANTS } from './buttonVariants'

type ButtonVariant = (typeof BUTTON_VARIANTS)[number]

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant
  showCaret?: boolean
}

export default function Button({
  variant = 'primary',
  type = 'button',
  showCaret = variant.endsWith('-with-icon'),
  className,
  children,
  ...props
}: ButtonProps) {
  const appearance = variant.startsWith('primary') ? 'primary' : 'secondary'

  return (
    <button
      {...props}
      type={type}
      data-variant={appearance}
      className={[styles.button, styles[appearance], className].filter(Boolean).join(' ')}
    >
      {showCaret && <span className={styles.playIcon} aria-hidden="true" data-testid="button-caret" />}
      {children}
    </button>
  )
}
