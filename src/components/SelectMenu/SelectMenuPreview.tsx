import SelectMenu from './SelectMenu'
import styles from './SelectMenu.module.css'

const TIME_OPTIONS = ['12:00 pm', '12:15 pm', '12:30 pm', '12:45 pm', '1:00 pm']

export default function SelectMenuPreview() {
  return (
    <section className={styles.preview} aria-labelledby="select-menu-preview-title">
      <h2 id="select-menu-preview-title" className={styles.previewTitle}>Select Menu</h2>

      <div className={styles.previewGrid}>
        <div>
          <h3 className={styles.previewLabel}>Default</h3>
          <SelectMenu label="Time" options={TIME_OPTIONS} defaultValue="12:30 pm" />
        </div>

        <div>
          <h3 className={styles.previewLabel}>Selected item</h3>
          <SelectMenu label="Time" options={TIME_OPTIONS} defaultValue="12:30 pm" defaultOpen />
        </div>

        <div>
          <h3 className={styles.previewLabel}>Hovered item</h3>
          <SelectMenu
            label="Time"
            options={TIME_OPTIONS}
            defaultValue="12:30 pm"
            defaultOpen
          />

        </div>
      </div>
    </section >
  )
}
