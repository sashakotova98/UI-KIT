import Link from './Link'
import styles from '../StatePreview.module.css'

const LINK_STATES = ['default', 'disabled', 'hover', 'pressed'] as const

export default function LinkPreview() {
  return (
    <section className={styles.section} aria-labelledby="link-preview-title">
      <h2 id="link-preview-title" className={styles.title}>Link</h2>

      <div className={[styles.layout, styles.links].join(' ')}>
        <div id="link-preview" className={[styles.panel, styles.linkGrid].join(' ')}>
          {LINK_STATES.map((state) => (
            <Link
              key={state}
              href="#link-preview"
              disabled={state === 'disabled'}
              data-preview-state={state}
            >
              Link
            </Link>
          ))}
        </div>

        <ul className={styles.states}>
          {LINK_STATES.map((state) => <li key={state}>{state}</li>)}
        </ul>
      </div>
    </section>
  )
}
