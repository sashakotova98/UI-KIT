import { useId, useState, type ComponentPropsWithoutRef } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import styles from './Input.module.css'

type InputProps = ComponentPropsWithoutRef<'input'> & {
  label: string
  error?: string
}

export default function Input({
  id,
  label,
  type = 'text',
  error,
  required,
  disabled,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const description = [describedBy, error ? errorId : undefined].filter(Boolean).join(' ')
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}{required && '*'}
      </label>

      <div className={styles.control}>
        <input
          {...props}
          id={inputId}
          type={isPassword && showPassword ? 'text' : type}
          className={[styles.input, className].filter(Boolean).join(' ')}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : invalid}
          aria-describedby={description || undefined}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.visibilityButton}
            disabled={disabled}
            aria-label={showPassword ? 'Сховати пароль' : 'Показати пароль'}
            onClick={() => setShowPassword((current) => !current)}
          >
            {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
          </button>
        )}
      </div>

      {error && <span id={errorId} className={styles.error}>{error}</span>}
    </div>
  )
}
