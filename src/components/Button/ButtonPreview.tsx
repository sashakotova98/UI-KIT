import Button from './Button'
import { BUTTON_VARIANTS } from './buttonVariants'
import styles from '../StatePreview.module.css'

const BUTTON_STATES = ['default', 'disabled', 'hover', 'pressed'] as const

export default function ButtonPreview() {
  return (
    <section className={styles.section} aria-labelledby="button-preview-title">
      <h2 id="button-preview-title" className={styles.title}>Button</h2>

      <div className={[styles.layout, styles.buttons].join(' ')}>
        <div className={[styles.panel, styles.buttonGrid].join(' ')}>
          {BUTTON_STATES.map((state) =>
            BUTTON_VARIANTS.map((variant) => (
              <Button
                key={`${state}-${variant}`}
                variant={variant}
                disabled={state === 'disabled'}
                data-preview-state={state}
              >
                Button
              </Button>
            )),
          )}
        </div>

        <ul className={styles.states}>
          {BUTTON_STATES.map((state) => <li key={state}>{state}</li>)}
        </ul>
      </div>
    </section>
  )
}
