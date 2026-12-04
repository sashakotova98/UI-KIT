import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import styles from './Modal.module.css'

type ModalContentProps = {
  title: string
  titleId?: string
  onClose?: () => void
  children: ReactNode
}

export default function ModalContent({ title, titleId, onClose, children }: ModalContentProps) {
  return (
    <div className={styles.panel}>
      <header className={styles.header}>
        <h3 id={titleId}>{title}</h3>
        {onClose ? (
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
            <X size={16} aria-hidden="true" />
          </button>
        ) : (
          <span className={styles.close} aria-hidden="true">
            <X size={16} />
          </span>
        )}
      </header>

      <div className={styles.content}>{children}</div>
    </div>
  )
}
