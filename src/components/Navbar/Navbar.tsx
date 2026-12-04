import styles from './Navbar.module.css'
import { useTheme } from '../../theme/ThemeContext'
import { Moon, Sun } from 'lucide-react'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>UI Kit</h1>

      <button
        type="button"
        role="switch"
        aria-label="Тёмная тема"
        aria-checked={isDark}
        className={styles.themeSwitch}
        onClick={toggleTheme}
      >
        <span className={styles.thumb} aria-hidden="true">
          {isDark ? <Moon size={14} /> : <Sun size={14} />}
        </span>
      </button>
    </header>
  )
}
