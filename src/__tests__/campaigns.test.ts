import { describe, expect, it } from 'vitest'
import { DEFAULT_TARGETING } from '@/lib/onboarding/targeting'
import { campaignCandidates, marketLabel, segmentLabel } from '@/lib/campaigns/icps'
import { buildLeads } from '@/lib/campaigns/leads'
import { DAY_MS, learningsFrom, simulate } from '@/lib/campaigns/simulate'
import { DEFAULT_SCHEDULE } from '@/lib/campaigns/store'
import type { StoredCampaign } from '@/lib/campaigns/types'

const LAUNCH = 1_000_000

function campaign(over: Partial<StoredCampaign> = {}): StoredCampaign {
    const cand = campaignCandidates(DEFAULT_TARGETING)[0]
    return {
        id: 'cmp-test',
        icpKey: cand.key,
        name: cand.name,
        persona: cand.persona,
        icon: cand.icon,
        buyingRole: cand.buyingRole,
        segmentLabel: cand.segmentLabel,
        marketLabel: cand.marketLabel,
        countryCodes: cand.countryCodes,
        industries: cand.industries,
        titles: cand.titles,
        version: 1,
        parentId: null,
        supersededBy: null,
        status: 'live',
        createdAt: LAUNCH,
        launchedAt: LAUNCH,
        activeMs: 0,
        resumedAt: LAUNCH,
        leadSeed: 'it-leader:test',
        leadCount: 60,
        excludedLeadIds: [],
        schedule: DEFAULT_SCHEDULE,
        senderIds: ['s1'],
        learnings: [],
        ...over,
    }
}

const leadsOf = (c: StoredCampaign) => buildLeads(c)
const at = (days: number) => LAUNCH + days * DAY_MS

describe('campaign briefs from the report', () => {
    it('names each campaign after its ICP, company size and markets', () => {
        const names = campaignCandidates(DEFAULT_TARGETING).map((c) => c.name)
        expect(names).toContain('IT Director / CIO · Mid-market 51–500 · Europe')
        expect(names).toHaveLength(4)
    })

    it('labels size bands as a segment and range', () => {
        expect(segmentLabel(['51-200', '201-500'])).toBe('Mid-market 51–500')
        expect(segmentLabel(['1-10', '11-50'])).toBe('Small business 1–50')
        expect(segmentLabel(['1001-5000', '10001+'])).toBe('Enterprise 1,001+')
        expect(segmentLabel([])).toBe('All company sizes')
    })

    it('adds individually chosen countries to the regions', () => {
        expect(marketLabel({ ...DEFAULT_TARGETING, regions: ['europe'], countries: ['au'] })).toBe('Europe + Australia')
        expect(marketLabel({ ...DEFAULT_TARGETING, regions: [], countries: ['de', 'pl'] })).toBe('Germany, Poland')
    })
})

describe('lead lists', () => {
    it('are stable for a seed and stay inside the target markets', () => {
        const c = campaign()
        const a = leadsOf(c)
        expect(a).toHaveLength(60)
        expect(leadsOf(c)).toEqual(a)
        expect(a.every((l) => c.countryCodes.includes(l.countryCode))).toBe(true)
        expect(a.every((l) => c.titles.includes(l.title))).toBe(true)
    })

    it('change with the seed, so a refreshed version gets fresh leads', () => {
        const a = leadsOf(campaign()).map((l) => l.name)
        const b = leadsOf(campaign({ leadSeed: 'it-leader:v2' })).map((l) => l.name)
        expect(a).not.toEqual(b)
    })
})

describe('simulation', () => {
    it('starts empty and only ever grows', () => {
        const c = campaign()
        const leads = leadsOf(c)
        expect(simulate(c, leads, LAUNCH).totals.invited).toBe(0)
        let prev = 0
        for (const d of [0.5, 1, 2, 3, 5]) {
            const t = simulate(c, leads, at(d)).totals
            expect(t.invited).toBeGreaterThanOrEqual(prev)
            expect(t.connected).toBeLessThanOrEqual(t.invited)
            expect(t.replied).toBeLessThanOrEqual(t.messaged)
            prev = t.invited
        }
    })

    it('sends no more than the daily limit per sender', () => {
        const c = campaign()
        const day1 = simulate(c, leadsOf(c), at(1)).totals.invited
        expect(day1).toBeLessThanOrEqual(DEFAULT_SCHEDULE.dailyLimit)
    })

    it('freezes while paused', () => {
        const live = campaign()
        const paused = campaign({ status: 'paused', activeMs: 2 * DAY_MS, resumedAt: null })
        const leads = leadsOf(live)
        const before = simulate(paused, leads, at(2)).totals
        const later = simulate(paused, leads, at(20)).totals
        expect(later).toEqual(before)
    })

    it('leaves out excluded leads', () => {
        const leads = leadsOf(campaign())
        const c = campaign({ excludedLeadIds: leads.slice(0, 10).map((l) => l.id) })
        expect(simulate(c, leads, at(1)).totals.leads).toBe(50)
    })

    it('drains once every lead has been worked, then explains what to change', () => {
        const c = campaign()
        const leads = leadsOf(c)
        const early = simulate(c, leads, at(1))
        expect(early.drained).toBe(false)
        const late = simulate(c, leads, at(early.drainDay + 0.1))
        expect(late.drained).toBe(true)
        expect(late.totals.invited).toBe(60)
        const learnings = learningsFrom(c, late)
        expect(learnings.length).toBeGreaterThan(0)
        expect(learnings.at(-1)).toContain('nobody hears from you twice')
    })

    it('never reports a draft as drained', () => {
        const c = campaign({ status: 'draft', launchedAt: null, resumedAt: null })
        expect(simulate(c, leadsOf(c), at(100)).drained).toBe(false)
    })
})
