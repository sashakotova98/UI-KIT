import type { ComponentPropsWithoutRef } from 'react'
import styles from './Link.module.css'

type LinkProps = ComponentPropsWithoutRef<'a'> & {
  href: string
  disabled?: boolean
}

export default function Link({
  href,
  disabled = false,
  className,
  onClick,
  ...props
}: LinkProps) {
  return (
    <a
      {...props}
      className={[styles.link, className].filter(Boolean).join(' ')}
      href={disabled ? undefined : href}
      role={disabled ? 'link' : undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : props.tabIndex}
      onClick={disabled ? undefined : onClick}
    >
      {props.children}
    </a>
  )
}