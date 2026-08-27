/** Weekday: 0 Sun … 6 Sat. Closed Mondays (1). */

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const hours = [
  { day: 0, label: 'Sunday', lunch: ['12:00', '14:30'], dinner: ['17:30', '21:30'] },
  { day: 1, label: 'Monday', closed: true },
  { day: 2, label: 'Tuesday', dinner: ['17:30', '21:30'] },
  { day: 3, label: 'Wednesday', dinner: ['17:30', '21:30'] },
  { day: 4, label: 'Thursday', dinner: ['17:30', '21:30'] },
  { day: 5, label: 'Friday', dinner: ['17:30', '21:30'] },
  { day: 6, label: 'Saturday', lunch: ['12:00', '14:30'], dinner: ['17:30', '21:30'] },
]

export function todayHours(date = new Date()) {
  return hours[date.getDay()]
}

export function formatRange(range) {
  if (!range) return null
  return `${toPrettyTime(range[0])} – ${toPrettyTime(range[1])}`
}

export function toPrettyTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  const hour = h % 12 || 12
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, '0')} ${suffix}`
}

export function toISODate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function parseISODate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function isMonday(iso) {
  return parseISODate(iso).getDay() === 1
}

export function isPastDate(iso) {
  const today = toISODate(new Date())
  return iso < today
}

export function hoursSummary(day) {
  if (day.closed) return 'Closed'
  const parts = []
  if (day.lunch) parts.push(`Lunch ${formatRange(day.lunch)}`)
  if (day.dinner) parts.push(`Dinner ${formatRange(day.dinner)}`)
  return parts.join(' · ')
}

export function todayStripLabel(date = new Date()) {
  const day = todayHours(date)
  if (day.closed) return `Closed ${day.label}`
  return `Open today · ${hoursSummary(day)}`
}

/** Latest dinner close across the week, so the copy tracks `hours` instead of a literal. */
export function lastSeating() {
  const ends = hours.filter((h) => !h.closed && h.dinner).map((h) => h.dinner[1]).sort()
  const latest = ends.at(-1)
  return latest ? toPrettyTime(latest) : null
}

export function closedDaysLabel() {
  const closed = hours.filter((h) => h.closed).map((h) => `${h.label}s`)
  return closed.length ? `Closed ${closed.join(' & ')}` : null
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/**
 * Whether the oak oven is in service right now — the house line, not a decoration.
 */
export function ovenStatus(date = new Date()) {
  const day = todayHours(date)
  if (day.closed) {
    return { on: false, line: 'Mondays we rest.' }
  }

  const now = date.getHours() * 60 + date.getMinutes()
  const windows = [day.lunch, day.dinner].filter(Boolean)

  for (const range of windows) {
    if (now >= toMinutes(range[0]) && now < toMinutes(range[1])) {
      return { on: true, line: 'Il forno è acceso.' }
    }
  }

  const next = windows.find((range) => now < toMinutes(range[0]))
  if (next) {
    return { on: false, line: `The oven lights at ${toPrettyTime(next[0])}.` }
  }

  const tomorrow = new Date(date)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const nextDay = todayHours(tomorrow)
  if (nextDay.closed) {
    return { on: false, line: 'The oven is out. Closed Monday.' }
  }
  return { on: false, line: 'The oven is out. See you tomorrow.' }
}
