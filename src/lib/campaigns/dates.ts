import type { DateRange } from '@/types/dashboard'
import type { CampaignSim, DailyPoint } from './simulate'

/** Default dashboard range: the last 30 days. */
export function defaultDateRange(): DateRange {
    const to = new Date()
    to.setHours(0, 0, 0, 0)
    const from = new Date(to)
    from.setDate(from.getDate() - 30)
    return { preset: 'last30', from, to }
}

const DAY = 86_400_000

export interface DatedPoint extends DailyPoint {
    date: Date
}

/**
 * Places a campaign's days on the calendar, with its current day as today, so
 * the dashboard's date range can filter compressed demo time like real time.
 */
export function datedDaily(sim: CampaignSim, today: Date): DatedPoint[] {
    const current = Math.max(1, sim.daily.length)
    const start = new Date(today)
    start.setHours(0, 0, 0, 0)
    return sim.daily.map((p, i) => ({ ...p, date: new Date(start.getTime() - (current - 1 - i) * DAY) }))
}

export function inRange(d: Date, range: DateRange): boolean {
    const from = new Date(range.from)
    from.setHours(0, 0, 0, 0)
    const to = new Date(range.to)
    to.setHours(23, 59, 59, 999)
    return d >= from && d <= to
}
