import SelectMenu from './SelectMenu'
import styles from './SelectMenuPreview.module.css'

const TIME_OPTIONS = [
  { value: '12:00', label: '12:00 pm' },
  { value: '12:15', label: '12:15 pm' },
  { value: '12:30', label: '12:30 pm' },
  { value: '12:45', label: '12:45 pm' },
  { value: '13:00', label: '1:00 pm' },
] as const

export default function SelectMenuPreview() {
  return (
    <section className={styles.preview} aria-labelledby="select-menu-preview-title">
      <h2 id="select-menu-preview-title" className={styles.previewTitle}>Select Menu</h2>

      <div className={styles.previewGrid}>
        <div>
          <h3 className={styles.previewLabel}>Default</h3>
          <SelectMenu label="Time" options={TIME_OPTIONS} defaultValue="12:30" />
        </div>

        <div>
          <h3 className={styles.previewLabel}>Selected item</h3>
          <SelectMenu label="Time" options={TIME_OPTIONS} defaultValue="12:30" defaultOpen />
        </div>

        <div data-preview-state="hovered-item">
          <h3 className={styles.previewLabel}>Hovered item</h3>
          <SelectMenu label="Time" options={TIME_OPTIONS} defaultValue="12:30" defaultOpen />
        </div>
      </div>
    </section>
  )
}
