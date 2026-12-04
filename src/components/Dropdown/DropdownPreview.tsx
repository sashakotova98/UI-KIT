import Dropdown from './Dropdown'
import styles from './DropdownPreview.module.css'

const PERIODS = ['Day', 'Week'] as const

const EXAMPLES = [
  { label: 'Default', open: false },
  { label: 'Hovered', open: false, hoveredTrigger: true },
  { label: 'Pressed', open: true, showSelection: false },
  { label: 'Hovered item', open: true, hoveredValue: 'Week', showSelection: false },
  { label: 'Selected item', open: true },
]

export default function DropdownPreview() {
  return (
    <section className={styles.preview} aria-labelledby="dropdown-preview-title">
      <h2 id="dropdown-preview-title" className={styles.title}>Dropdown</h2>

      <div className={styles.grid}>
        {EXAMPLES.map(({ label, open, hoveredTrigger, hoveredValue, showSelection }) => (
          <div
            key={label}
            data-hovered-trigger={hoveredTrigger}
            data-show-selection={showSelection}
          >
            <h3 className={styles.label}>{label}</h3>
            <Dropdown
              label="Period"
              options={PERIODS}
              defaultValue="Week"
              defaultOpen={open}
              previewHoveredValue={hoveredValue}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
