import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import styles from './SelectMenu.module.css'

export type SelectMenuProps = {
  appearance?: 'field' | 'dropdown'
  label: string
  options: readonly string[]
  defaultValue?: string
  defaultOpen?: boolean
  previewHoveredValue?: string
  onValueChange?: (value: string) => void
}

export default function SelectMenu({
  appearance = 'field',
  label,
  options,
  defaultValue,
  defaultOpen = false,
  previewHoveredValue,
  onValueChange,
}: SelectMenuProps) {
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [value, setValue] = useState(defaultValue)
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const selectedIndex = Math.max(options.indexOf(value ?? ''), 0)
  const selectedValue = options[selectedIndex]
  const expanded = isOpen && options.length > 0

  useEffect(() => {
    if (!expanded || activeIndex === null) return

    const list = listRef.current
    list?.focus({ preventScroll: true })
    list?.children[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [expanded, activeIndex])

  function closeMenu(restoreFocus = false) {
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true })
    setIsOpen(false)
    setActiveIndex(null)
  }

  function openMenu() {
    setActiveIndex(selectedIndex)
    setIsOpen(true)
  }

  function select(option: string) {
    setValue(option)
    closeMenu(true)
    onValueChange?.(option)
  }

  function handleListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const index = activeIndex ?? selectedIndex

    switch (event.key) {
      case 'ArrowDown':
        setActiveIndex(Math.min(index + 1, options.length - 1))
        break
      case 'ArrowUp':
        setActiveIndex(Math.max(index - 1, 0))
        break
      case 'Home':
        setActiveIndex(0)
        break
      case 'End':
        setActiveIndex(options.length - 1)
        break
      case 'Enter':
      case ' ':
        select(options[index])
        break
      case 'Escape':
        event.stopPropagation()
        closeMenu(true)
        break
      default:
        return
    }

    event.preventDefault()
  }

  return (
    <div
      className={styles.selectMenu} data-appearance={appearance}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
    >
      <span id={`${id}-label`} className={styles.label}>{label}</span>
      <button
        ref={triggerRef}
        id={`${id}-value`}
        type="button"
        className={styles.trigger}
        disabled={options.length === 0}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-haspopup="listbox"
        aria-expanded={expanded}
        aria-controls={expanded ? `${id}-list` : undefined}
        onClick={() => expanded ? closeMenu() : openMenu()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            openMenu()
          } else if (event.key === 'Escape' && expanded) {
            event.preventDefault()
            event.stopPropagation()
            closeMenu()
          }
        }}
      >
        {selectedValue ?? 'Select an option'}
      </button>

      {expanded && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          className={styles.menu}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={activeIndex === null ? undefined : `${id}-option-${activeIndex}`}
          onKeyDown={handleListKeyDown}
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${id}-option-${index}`}
              className={styles.option}
              role="option"
              aria-selected={index === selectedIndex}
              data-active={index === activeIndex || undefined}
              data-preview-state={option === previewHoveredValue ? 'hover' : undefined}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
