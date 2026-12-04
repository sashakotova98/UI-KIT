import { useId, type ComponentPropsWithoutRef } from 'react'
import styles from './Textarea.module.css'

type TextareaProps = ComponentPropsWithoutRef<'textarea'> & {
  label: string
}

export default function Textarea({
  id,
  label,
  className,
  rows = 4,
  required,
  disabled,
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={textareaId}>
        {label}{required && '*'}
      </label>
      <textarea
        {...props}
        id={textareaId}
        className={[styles.textarea, className].filter(Boolean).join(' ')}
        rows={rows}
        required={required}
        disabled={disabled}
      />
    </div>
  )
}
