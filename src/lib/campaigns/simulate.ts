import { unit } from './random'
import type { Lead, StoredCampaign } from './types'

/**
 * Mock campaign engine. Outcomes are deterministic per lead, and time is
 * compressed so a demo shows a campaign working through its list: one campaign
 * day passes every DAY_MS of live (unpaused) time.
 */
export const DAY_MS = 30_000

/** Days after the last invite before an unanswered request counts as no response. */
const NO_RESPONSE_AFTER = 4

export type Sentiment = 'interested' | 'question' | 'not-now' | 'referral'
export type LeadStage = 'queued' | 'invited' | 'connected' | 'replied' | 'no-response'

export interface LeadPlan {
    lead: Lead
    invitedDay: number
    connectedDay: number | null
    messagedDay: number | null
    repliedDay: number | null
    sentiment: Sentiment | null
}

export interface LeadOutcome extends LeadPlan {
    stage: LeadStage
}

export interface CampaignTotals {
    leads: number
    invited: number
    connected: number
    messaged: number
    replied: number
    interested: number
    acceptRate: number
    replyRate: number
}

export interface DailyPoint {
    day: number
    invited: number
    connected: number
    messaged: number
    replied: number
}

export interface CampaignSim {
    /** Campaign days elapsed (fractional). */
    days: number
    /** Day the last lead is fully worked. */
    drainDay: number
    drained: boolean
    /** 0–1 share of the list contacted so far. */
    progress: number
    outcomes: LeadOutcome[]
    totals: CampaignTotals
    daily: DailyPoint[]
}

const RATES: Record<string, { accept: number; reply: number }> = {
    'it-leader': { accept: 0.38, reply: 0.26 },
    'security-lead': { accept: 0.44, reply: 0.31 },
    'compliance-lead': { accept: 0.33, reply: 0.22 },
    executive: { accept: 0.27, reply: 0.19 },
}

const SENTIMENTS: Sentiment[] = ['interested', 'question', 'not-now', 'referral']
const SENTIMENT_WEIGHTS = [0.4, 0.25, 0.2, 0.15]

export function activeDays(c: StoredCampaign, now: number): number {
    if (c.status === 'draft' || c.launchedAt === null) return 0
    const live = c.status === 'live' && c.resumedAt !== null ? Math.max(0, now - c.resumedAt) : 0
    return (c.activeMs + live) / DAY_MS
}

/** Invites per day across all the campaign's senders. */
export function dailyCapacity(c: Pick<StoredCampaign, 'schedule' | 'senderIds'>): number {
    return Math.max(1, c.schedule.dailyLimit * Math.max(1, c.senderIds.length))
}

/** When each lead is contacted and how it responds — fixed per lead. */
export function planLeads(c: StoredCampaign, leads: Lead[]): LeadPlan[] {
    const excluded = new Set(c.excludedLeadIds)
    const base = RATES[c.icpKey] ?? RATES['it-leader']
    // Later versions run on what the previous one learned.
    const lift = Math.min(0.12, (c.version - 1) * 0.05)
    const accept = base.accept + lift
    const reply = base.reply + lift
    const perDay = dailyCapacity(c)

    return leads
        .filter((l) => !excluded.has(l.id))
        .map((lead, i) => {
            const invitedDay = Math.floor(i / perDay) + unit(lead.id + ':t') * 0.9
            const accepted = unit(lead.id + ':a') < accept
            const connectedDay = accepted ? invitedDay + 0.4 + unit(lead.id + ':c') * 2.2 : null
            const messagedDay = connectedDay === null ? null : connectedDay + 0.05
            const replied = messagedDay !== null && unit(lead.id + ':r') < reply
            const repliedDay = replied && messagedDay !== null ? messagedDay + 0.3 + unit(lead.id + ':d') * 2 : null

            let sentiment: Sentiment | null = null
            if (replied) {
                let r = unit(lead.id + ':s')
                sentiment = SENTIMENTS[SENTIMENTS.length - 1]
                for (let k = 0; k < SENTIMENTS.length; k++) {
                    r -= SENTIMENT_WEIGHTS[k]
                    if (r < 0) {
                        sentiment = SENTIMENTS[k]
                        break
                    }
                }
            }
            return { lead, invitedDay, connectedDay, messagedDay, repliedDay, sentiment }
        })
}

function stageAt(p: LeadPlan, day: number): LeadStage {
    if (day < p.invitedDay) return 'queued'
    if (p.repliedDay !== null && day >= p.repliedDay) return 'replied'
    if (p.connectedDay !== null && day >= p.connectedDay) return 'connected'
    if (p.connectedDay === null && day >= p.invitedDay + NO_RESPONSE_AFTER) return 'no-response'
    return 'invited'
}

export function simulate(c: StoredCampaign, leads: Lead[], now: number): CampaignSim {
    const plans = planLeads(c, leads)
    const days = activeDays(c, now)

    const lastInvite = plans.reduce((m, p) => Math.max(m, p.invitedDay), 0)
    const lastEvent = plans.reduce(
        (m, p) => Math.max(m, p.repliedDay ?? p.messagedDay ?? p.connectedDay ?? 0),
        0
    )
    const drainDay = Math.max(lastInvite + NO_RESPONSE_AFTER, lastEvent) + 0.25

    const outcomes = plans.map((p) => ({ ...p, stage: stageAt(p, days) }))
    const hit = (d: number | null) => d !== null && d <= days

    const invited = plans.filter((p) => hit(p.invitedDay)).length
    const connected = plans.filter((p) => hit(p.connectedDay)).length
    const messaged = plans.filter((p) => hit(p.messagedDay)).length
    const repliedPlans = plans.filter((p) => hit(p.repliedDay))
    const replied = repliedPlans.length

    const daily: DailyPoint[] = []
    const shownDays = Math.min(Math.ceil(days), Math.ceil(drainDay))
    for (let d = 0; d < shownDays; d++) {
        const inDay = (v: number | null) => v !== null && v >= d && v < d + 1 && v <= days
        daily.push({
            day: d + 1,
            invited: plans.filter((p) => inDay(p.invitedDay)).length,
            connected: plans.filter((p) => inDay(p.connectedDay)).length,
            messaged: plans.filter((p) => inDay(p.messagedDay)).length,
            replied: plans.filter((p) => inDay(p.repliedDay)).length,
        })
    }

    return {
        days,
        drainDay,
        drained: c.status !== 'draft' && days >= drainDay,
        progress: plans.length ? invited / plans.length : 0,
        outcomes,
        totals: {
            leads: plans.length,
            invited,
            connected,
            messaged,
            replied,
            interested: repliedPlans.filter((p) => p.sentiment === 'interested').length,
            acceptRate: invited ? connected / invited : 0,
            replyRate: messaged ? replied / messaged : 0,
        },
        daily,
    }
}

const pct = (n: number) => `${Math.round(n * 100)}%`

/** What a refreshed version changes, read off the run it replaces. */
export function learningsFrom(c: StoredCampaign, sim: CampaignSim): string[] {
    const out: string[] = []
    const worked = sim.outcomes.filter((o) => o.stage !== 'queued')

    const byCountry = new Map<string, { connected: number; replied: number }>()
    for (const o of worked) {
        const row = byCountry.get(o.lead.country) ?? { connected: 0, replied: 0 }
        if (o.connectedDay !== null) row.connected++
        if (o.stage === 'replied') row.replied++
        byCountry.set(o.lead.country, row)
    }
    const bestCountry = [...byCountry.entries()]
        .filter(([, v]) => v.connected >= 3)
        .sort((a, b) => b[1].replied / b[1].connected - a[1].replied / a[1].connected)[0]
    if (bestCountry) {
        out.push(
            `More of the list from ${bestCountry[0]}: ${pct(bestCountry[1].replied / bestCountry[1].connected)} of accepted contacts there replied, the best of any market.`
        )
    }

    const byTitle = new Map<string, { invited: number; connected: number }>()
    for (const o of worked) {
        const row = byTitle.get(o.lead.title) ?? { invited: 0, connected: 0 }
        row.invited++
        if (o.connectedDay !== null) row.connected++
        byTitle.set(o.lead.title, row)
    }
    const bestTitle = [...byTitle.entries()]
        .filter(([, v]) => v.invited >= 4)
        .sort((a, b) => b[1].connected / b[1].invited - a[1].connected / a[1].invited)[0]
    if (bestTitle) {
        out.push(
            `${bestTitle[0]} titles ranked first: they accepted ${pct(bestTitle[1].connected / bestTitle[1].invited)} of requests against ${pct(sim.totals.acceptRate)} overall.`
        )
    }

    const replyLags = sim.outcomes
        .filter((o) => o.repliedDay !== null && o.messagedDay !== null)
        .map((o) => (o.repliedDay as number) - (o.messagedDay as number))
    if (replyLags.length) {
        const avg = replyLags.reduce((s, v) => s + v, 0) / replyLags.length
        out.push(
            `Follow-up moved to day ${Math.max(2, Math.round(avg + 1))}: replies came ${avg.toFixed(1)} days after the first message on average.`
        )
    }

    out.push(`All ${sim.totals.leads} contacts from v${c.version} left out, so nobody hears from you twice.`)
    return out
}
