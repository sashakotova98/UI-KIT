import { Check, ChevronDown, Pencil, Square, SquareCheck, Trash2, X } from 'lucide-react'
import closeEye from '../../assets/eye-close-line.svg'
import eye from '../../assets/eye.svg'
import styles from './IconPreview.module.css'

const EYE_ICONS = [
  { name: 'Closed eye', src: closeEye },
  { name: 'Open eye', src: eye },
]

const ICONS = [
  { name: 'Unchecked box', Icon: Square },
  { name: 'Checked box', Icon: SquareCheck },
  { name: 'Edit', Icon: Pencil },
  { name: 'Delete', Icon: Trash2 },
  { name: 'Expand', Icon: ChevronDown },
  { name: 'Close', Icon: X },
  { name: 'Confirm', Icon: Check },
]

export default function IconPreview() {
  return (
    <section aria-labelledby="icon-preview-title">
      <h2 id="icon-preview-title" className={styles.title}>Icon</h2>

      <div className={styles.panel}>
        <div className={styles.row}>
          {EYE_ICONS.map(({ name, src }) => (
            <span
              key={name}
              className={styles.asset}
              style={{ maskImage: `url("${src}")` }}
              role="img"
              aria-label={name}
            />
          ))}
        </div>

        <div className={styles.row}>
          {ICONS.map(({ name, Icon }) => (
            <Icon key={name} size={16} role="img" aria-label={name} />
          ))}
        </div>
      </div>
    </section>
  )
}
