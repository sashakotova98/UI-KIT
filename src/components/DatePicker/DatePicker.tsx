import { useId, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import styles from './DatePicker.module.css'

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' })
const dayFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' })

type DatePickerProps = {
  defaultValue?: Date
  onDateChange?: (date: Date) => void
}

function startOfMonth(date: Date) {
  const month = new Date(date)
  month.setDate(1)
  month.setHours(0, 0, 0, 0)
  return month
}

export default function DatePicker({ defaultValue, onDateChange }: DatePickerProps) {
  const monthId = useId()
  const [visibleMonth, setVisibleMonth] = useState(() => startOfMonth(defaultValue ?? new Date()))
  const [selectedDate, setSelectedDate] = useState(defaultValue)
  const currentMonth = visibleMonth.getMonth()
  const currentYear = visibleMonth.getFullYear()
  const firstWeekday = visibleMonth.getDay()

  const days = Array.from({ length: 42 }, (_, index) => {
    const day = new Date(visibleMonth)
    day.setDate(index - firstWeekday + 1)
    return day
  })

  function changeMonth(offset: number) {
    setVisibleMonth((month) => {
      const nextMonth = new Date(month)
      nextMonth.setMonth(nextMonth.getMonth() + offset)
      return nextMonth
    })
  }

  function selectDay(day: Date) {
    setSelectedDate(day)
    onDateChange?.(new Date(day))
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <h3 id={monthId} className={styles.month} aria-live="polite">
          {monthFormatter.format(visibleMonth)}
        </h3>

        <div className={styles.navigation}>
          <button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next month" onClick={() => changeMonth(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <table className={styles.grid} aria-labelledby={monthId}>
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th key={weekday} scope="col" aria-label={weekday}>{weekday[0]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 6 }, (_, week) => (
            <tr key={days[week * 7].getTime()}>
              {days.slice(week * 7, week * 7 + 7).map((day) => {
                const dayNumber = day.getDate()
                const outside = day.getMonth() !== currentMonth
                const selected = !outside &&
                  selectedDate?.getFullYear() === currentYear &&
                  selectedDate.getMonth() === currentMonth &&
                  selectedDate.getDate() === dayNumber

                return (
                  <td key={day.getTime()}>
                    {outside ? (
                      <span className={styles.outside}>{dayNumber}</span>
                    ) : (
                      <button
                        className={styles.day}
                        type="button"
                        aria-label={dayFormatter.format(day)}
                        aria-pressed={selected}
                        onClick={() => selectDay(day)}
                      >
                        {dayNumber}
                      </button>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
