import { useId } from 'react'
import styles from './ColourPicker.module.css'

type ColourOption = {
  label: string
  value: string
}

type ColourPickerProps = {
  label?: string
  name?: string
  colours: readonly ColourOption[]
  defaultValue?: string
  onColourChange?: (value: string) => void
}

export default function ColourPicker({
  label = 'Colour',
  name,
  colours,
  defaultValue,
  onColourChange,
}: ColourPickerProps) {
  const groupId = useId()

  return (
    <fieldset className={styles.field}>
      <legend className={styles.label}>{label}</legend>

      <div className={styles.palette}>
        {colours.map(({ label: colourLabel, value }) => (
          <input
            key={value}
            className={styles.swatch}
            type="radio"
            name={name ?? groupId}
            value={value}
            defaultChecked={value === defaultValue}
            aria-label={colourLabel}
            title={colourLabel}
            style={{ backgroundColor: value }}
            onChange={() => onColourChange?.(value)}
          />
        ))}
      </div>
    </fieldset>
  )
}
