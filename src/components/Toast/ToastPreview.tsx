import { useState } from 'react'
import Toast from './Toast'
import styles from './ToastPreview.module.css'

export default function ToastPreview() {
  const [isVisible, setIsVisible] = useState(true)

  return (
    <section className={styles.preview} aria-labelledby="toast-preview-title">
      <h2 id="toast-preview-title" className={styles.previewTitle}>Toast</h2>
      {isVisible && (
        <Toast message="Event deleted" onClose={() => setIsVisible(false)} />
      )}
    </section>
  )
}
