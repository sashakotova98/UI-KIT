import { Button, BUTTON_VARIANTS } from '../../index'
import styles from '../StatePreview.module.css'

const BUTTON_STATES = ['default', 'disabled', 'hover', 'pressed'] as const

function getPreviewClass(variant: (typeof BUTTON_VARIANTS)[number], state: (typeof BUTTON_STATES)[number]) {
  const isPrimary = variant.startsWith('primary')

  if (state === 'hover') return isPrimary ? styles.primaryHover : styles.secondaryHover
  if (state === 'pressed') return isPrimary ? styles.primaryPressed : styles.secondaryPressed
  return undefined
}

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
                className={getPreviewClass(variant, state)}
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
