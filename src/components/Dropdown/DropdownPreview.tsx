import Dropdown from './Dropdown'
import styles from './DropdownPreview.module.css'

const PERIODS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
] as const

const EXAMPLES = [
  { label: 'Default', open: false },
  { label: 'Hovered', open: false, previewState: 'hovered' },
  { label: 'Pressed', open: true, previewState: 'pressed' },
  { label: 'Hovered item', open: true, previewState: 'hovered-item' },
  { label: 'Selected item', open: true },
] as const

export default function DropdownPreview() {
  return (
    <section className={styles.preview} aria-labelledby="dropdown-preview-title">
      <h2 id="dropdown-preview-title" className={styles.title}>Dropdown</h2>

      <div className={styles.grid}>
        {EXAMPLES.map(({ label, open, ...rest }) => (
          <div
            key={label}
            data-preview-state={'previewState' in rest ? rest.previewState : undefined}
          >
            <h3 className={styles.label}>{label}</h3>
            <Dropdown
              label="Period"
              options={PERIODS}
              defaultValue="week"
              defaultOpen={open}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
