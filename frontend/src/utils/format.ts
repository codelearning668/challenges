import { format, formatDistanceToNow, differenceInDays, differenceInHours, differenceInMinutes } from 'date-fns'

// ---------- dates ----------

export const formatDate = (date: Date | string): string =>
    format(new Date(date), 'MMM dd, yyyy')

export const formatDateTime = (date: Date | string): string =>
    format(new Date(date), 'MMM dd, yyyy HH:mm')

/** Relative time like "2 hours ago" */
export const formatRelativeTime = (date: Date | string): string =>
    formatDistanceToNow(new Date(date), { addSuffix: true })

/** Returns true when the challenge's end date is today or later. */
export const isChallengeActive = (endDate: string | null | undefined): boolean => {
  if (!endDate) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const end = new Date(`${endDate}T00:00:00`)
  return end >= today
}

/** Returns a short countdown string like "5d left", "3h left", or "Ended" */
export const getTimeLeft = (endDate: string): string => {
  const end = new Date(`${endDate}T23:59:59`)
  const now = new Date()
  if (end < now) return 'Ended'

  const days = differenceInDays(end, now)
  if (days > 0) return `${days}d left`

  const hours = differenceInHours(end, now)
  if (hours > 0) return `${hours}h left`

  const mins = differenceInMinutes(end, now)
  return `${Math.max(0, mins)}m left`
}

// ---------- numbers & text ----------

export const formatNumber = (num: number): string => num.toLocaleString()

export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - 3) + '...'
}

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0) return `${hours}h ${mins}m`
  return `${mins}m`
}

// ---------- lap times ----------

export const formatDurationJson = (value: string | null | undefined): string =>
    value ?? '—'

export const parseLapTime = (input: string): number => {
  const trimmed = input.trim().replace(',', '.')
  if (!trimmed) return NaN

  if (!trimmed.includes(':')) {
    const n = Number(trimmed)
    return Number.isFinite(n) ? n : NaN
  }

  const parts = trimmed.split(':')
  if (parts.length !== 2) return NaN
  const mins = Number(parts[0])
  const secs = Number(parts[1])
  if (!Number.isFinite(mins) || !Number.isFinite(secs)) return NaN
  if (mins < 0 || secs < 0 || secs >= 60) return NaN
  return mins * 60 + secs
}

export const formatLapTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  const ms = Math.round((seconds - Math.floor(seconds)) * 1000)
  return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}.${ms.toString().padStart(3, '0')}`
}

// ---------- track length ----------

export const formatTrackLength = (km: number | null | undefined): string =>
    km == null ? '—' : `${km.toFixed(3)} km`

// ---------- gaps (F1-style) ----------

export const gapBetween = (
    a: string | null | undefined,
    b: string | null | undefined,
): number | null => {
  if (!a || !b) return null
  const sa = parseLapTime(a)
  const sb = parseLapTime(b)
  if (!Number.isFinite(sa) || !Number.isFinite(sb)) return null
  return sa - sb
}

export const formatGap = (gapSeconds: number | null | undefined): string => {
  if (gapSeconds == null || gapSeconds <= 0) return '—'
  if (gapSeconds < 60) return `+${gapSeconds.toFixed(3)}`

  const mins = Math.floor(gapSeconds / 60)
  const secs = gapSeconds - mins * 60
  return `+${mins}:${secs.toFixed(3).padStart(6, '0')}`
}