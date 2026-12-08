import DatePicker from './DatePicker'
import styles from './DatePickerPreview.module.css'

export default function DatePickerPreview() {
  return (
    <section className={styles.preview} aria-labelledby="date-picker-preview-title">
      <h2 id="date-picker-preview-title" className={styles.previewTitle}>Date picker</h2>
      <DatePicker defaultValue={new Date(2023, 10, 2)} />
    </section>
  )
}
