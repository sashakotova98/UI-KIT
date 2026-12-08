import Textarea from './Textarea'
import styles from './TextareaPreview.module.css'

const DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'

export default function TextareaPreview() {
  return (
    <section className={styles.preview} aria-labelledby="textarea-preview-title">
      <h2 id="textarea-preview-title" className={styles.previewTitle}>Text Area</h2>
      <Textarea
        label="Description"
        name="description"
        placeholder="Enter a description"
        defaultValue={DESCRIPTION}
      />
    </section>
  )
}
