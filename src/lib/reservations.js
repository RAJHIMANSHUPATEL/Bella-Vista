import { restaurant } from '../data/restaurant.js'
import { hours, isMonday, isPastDate, parseISODate, toISODate, toPrettyTime } from '../data/hours.js'

const STORAGE_KEY = 'bv-reservations-v1'
const CAPACITY = restaurant.capacity
const LIMITED_AT = 8

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0
  return Math.abs(h)
}

function timesBetween(start, end, stepMin = 30) {
  const [sh, sm] = start.split(':').map(Number)
  const [eh, em] = end.split(':').map(Number)
  const times = []
  for (let m = sh * 60 + sm; m <= eh * 60 + em; m += stepMin) {
    const hh = String(Math.floor(m / 60)).padStart(2, '0')
    const mm = String(m % 60).padStart(2, '0')
    times.push(`${hh}:${mm}`)
  }
  return times
}

export function serviceWindowsForDate(iso) {
  const day = hours[parseISODate(iso).getDay()]
  if (!day || day.closed) return []
  const windows = []
  if (day.lunch) windows.push({ service: 'Lunch', times: timesBetween(day.lunch[0], day.lunch[1]) })
  if (day.dinner) windows.push({ service: 'Dinner', times: timesBetween(day.dinner[0], day.dinner[1]) })
  return windows
}

/** Deterministic “how the book already looks” so the grid is never all-open. */
export function seededTaken(iso, time) {
  const bucket = hash(`${iso}|${time}`) % 11
  if (bucket === 0) return CAPACITY
  if (bucket === 1) return CAPACITY - 3
  if (bucket === 2) return CAPACITY - 6
  if (bucket === 3) return 22
  if (bucket === 4) return 14
  return 4 + (hash(`${time}|${iso}`) % 10)
}

export function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

export function bookedCovers(iso, time, bookings = loadBookings()) {
  return bookings
    .filter((b) => b.date === iso && b.time === time)
    .reduce((sum, b) => sum + Number(b.party), 0)
}

export function remainingCovers(iso, time, bookings = loadBookings()) {
  return Math.max(0, CAPACITY - seededTaken(iso, time) - bookedCovers(iso, time, bookings))
}

export function slotStatus(iso, time, party, bookings = loadBookings()) {
  const remaining = remainingCovers(iso, time, bookings)
  if (remaining <= 0) return { remaining, state: 'full', available: false }
  if (remaining < party) return { remaining, state: 'too-small', available: false }
  if (remaining <= LIMITED_AT) return { remaining, state: 'limited', available: true }
  return { remaining, state: 'open', available: true }
}

export function canBookDate(iso) {
  if (!iso) return false
  if (isPastDate(iso)) return false
  if (isMonday(iso)) return false
  return true
}

export function nextOpenDate(from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  for (let i = 0; i < 14; i += 1) {
    const iso = toISODate(d)
    if (canBookDate(iso) && serviceWindowsForDate(iso).length) return iso
    d.setDate(d.getDate() + 1)
  }
  return toISODate(from)
}

export function formatPhone(value) {
  const digits = String(value).replace(/\D/g, '').slice(0, 10)
  const len = digits.length
  if (len === 0) return ''
  if (len < 4) return `(${digits}`
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

export function isValidPhone(value) {
  return String(value).replace(/\D/g, '').length === 10
}

export function makeId() {
  const n = 1000 + (hash(String(Date.now()) + Math.random()) % 9000)
  return `BV-${n}`
}

export function createBooking(payload) {
  const bookings = loadBookings()
  const status = slotStatus(payload.date, payload.time, payload.party, bookings)
  if (!status.available) {
    throw new Error('That time is no longer open for your party size.')
  }
  const booking = {
    id: makeId(),
    createdAt: new Date().toISOString(),
    ...payload,
  }
  saveBookings([...bookings, booking])
  sessionStorage.setItem('bv-last-booking', JSON.stringify(booking))
  return booking
}

export function getLastBooking() {
  try {
    const raw = sessionStorage.getItem('bv-last-booking')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function getBookingById(id) {
  if (!id) return null
  return loadBookings().find((b) => b.id === id) ?? null
}

export function prettyDate(iso) {
  return parseISODate(iso).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export function icsFor(booking) {
  const start = parseISODate(booking.date)
  const [hh, mm] = booking.time.split(':').map(Number)
  start.setHours(hh, mm, 0, 0)
  const end = new Date(start.getTime() + 90 * 60 * 1000)
  const stamp = (d) => {
    const p = (n) => String(n).padStart(2, '0')
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`
  }
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bella Vista//Reservation//EN',
    'BEGIN:VEVENT',
    `UID:${booking.id}@bellavista.demo`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:Bella Vista — table for ${booking.party}`,
    `LOCATION:${restaurant.address.line}`,
    `DESCRIPTION:Reservation ${booking.id}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  return ics
}

export function downloadIcs(booking) {
  const blob = new Blob([icsFor(booking)], { type: 'text/calendar' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${booking.id}.ics`
  a.click()
  URL.revokeObjectURL(url)
}

export { toPrettyTime, CAPACITY }
