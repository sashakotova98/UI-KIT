import { useState } from 'react'
import ModalContent from './ModalContent'
import styles from './ModalPreview.module.css'

export default function ModalPreview() {
  const [isVisible, setIsVisible] = useState(true)

  return (
    <section className={styles.preview} aria-labelledby="modal-preview-title">
      <h2 id="modal-preview-title" className={styles.previewTitle}>Modal</h2>

      {isVisible && (
        <div className={styles.frame}>
          <ModalContent title="Title" onClose={() => setIsVisible(false)}>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
              ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
              ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
          </ModalContent>
        </div>
      )}
    </section>
  )
}
