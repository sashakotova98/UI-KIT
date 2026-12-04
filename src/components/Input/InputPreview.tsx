import { Fragment } from 'react'
import Input from './Input'
import styles from './Input.module.css'

const INPUT_STATES = ['Default', 'Filled', 'Active', 'Disabled', 'Error'] as const

export default function InputPreview() {
  return (
    <section className={styles.preview} aria-labelledby="input-preview-title">
      <h2 id="input-preview-title" className={styles.previewTitle}>Input field</h2>

      <div className={styles.previewGrid}>
        {INPUT_STATES.map((state) => {
          const isFilled = state !== 'Default'
          const disabled = state === 'Disabled'
          const error = state === 'Error' ? 'Error message' : undefined
          const previewState = state === 'Active' ? 'active' : undefined

          return (
            <Fragment key={state}>
              <Input
                label="Username"
                placeholder="Enter your username"
                defaultValue={isFilled ? 'QuantumSphinx23' : undefined}
                disabled={disabled}
                error={error}
                data-preview-state={previewState}
                required
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                defaultValue={isFilled ? 'DemoPass' : undefined}
                disabled={disabled}
                error={error}
                data-preview-state={previewState}
                required
              />
              <span className={styles.stateName}>{state}</span>
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}
