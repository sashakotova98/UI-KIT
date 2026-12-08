import ColourPicker from './ColourPicker'
import styles from './ColourPickerPreview.module.css'

const COLOURS = [
  { label: 'Berry', value: '#9e254d' },
  { label: 'Pink', value: '#e00058' },
  { label: 'Orange', value: '#e65e36' },
  { label: 'Yellow', value: '#dfc257' },
  { label: 'Lime', value: '#b5c02c' },
  { label: 'Green', value: '#11aa68' },
  { label: 'Teal', value: '#3d9187' },
  { label: 'Forest green', value: '#397f4c' },
  { label: 'Sky blue', value: '#3a98d9' },
  { label: 'Indigo', value: '#404ea9' },
  { label: 'Periwinkle', value: '#6e79ca' },
  { label: 'Purple', value: '#882b9d' },
] as const

export default function ColourPickerPreview() {
  return (
    <section className={styles.preview} aria-labelledby="colour-picker-preview-title">
      <h2 id="colour-picker-preview-title" className={styles.previewTitle}>Colour Picker</h2>

      <div className={styles.previewGrid}>
        <div>
          <h3 className={styles.previewLabel}>Default</h3>
          <ColourPicker colours={COLOURS} />
        </div>

        <div>
          <h3 className={styles.previewLabel}>Colour picked</h3>
          <ColourPicker colours={COLOURS} defaultValue="#e00058" />
        </div>
      </div>
    </section>
  )
}
