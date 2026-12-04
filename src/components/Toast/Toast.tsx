import { X } from 'lucide-react'
import styles from './Toast.module.css'

type ToastProps = {
  message: string
  onClose: () => void
}

export default function Toast({ message, onClose }: ToastProps) {
  return (
    <div className={styles.toast}>
      <div role="status" className={styles.message}>{message}</div>
      <button
        type="button"
        className={styles.close}
        aria-label="Close notification"
        onClick={onClose}
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
