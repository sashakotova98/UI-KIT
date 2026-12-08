import { Checkbox } from '../../index'
import styles from './CheckboxPreview.module.css'

export default function CheckboxPreview() {
  return (
    <div className={styles.preview}>
      <section aria-labelledby="checkbox-preview-title">
        <h2 id="checkbox-preview-title" className={styles.previewTitle}>Checkbox</h2>

        <div className={styles.previewPanel}>
          <Checkbox aria-label="сповіщення" defaultChecked />
          <Checkbox aria-label="сповіщення інше" />
        </div>
      </section>

      <section aria-labelledby="checkbox-with-label-preview-title">
        <h2 id="checkbox-with-label-preview-title" className={styles.previewTitle}>
          Checkbox with label
        </h2>

        <div className={[styles.previewPanel, styles.previewStack].join(' ')}>
          <Checkbox label="Text" defaultChecked />
          <Checkbox label="Text" />
        </div>
      </section>
    </div>
  )
}
