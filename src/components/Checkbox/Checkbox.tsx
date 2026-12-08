import styles from './Checkbox.module.css'
import type { ComponentPropsWithoutRef } from 'react'

type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
  label?: string
}

export default function Checkbox({
  label,
  className,
  ...props
}: CheckboxProps) {
  return (
    <label className={[styles.label, className].filter(Boolean).join(' ')}>
      <input
        {...props}
        type="checkbox"
        className={styles.checkbox}
      />
      {label ? <span>{label}</span> : null}
    </label>
  )
}