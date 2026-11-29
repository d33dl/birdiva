import type { HealthStatus } from '@/types/dashboard'

/**
 * Auto-campaigns: every ICP in the GTM report is a potential LinkedIn campaign,
 * aimed at the markets chosen in Target settings. Prototype — all data is mocked
 * and lives in the browser.
 */

/** A LinkedIn profile that sends on the user's behalf. */
export interface Sender {
    id: string
    name: string
    initials: string
    headline: string
    profileUrl: string
    connectedAt: number
    health: HealthStatus
}

export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'

export interface CampaignSchedule {
    /** Connection requests per sender per day. */
    dailyLimit: number
    days: Weekday[]
    /** Sending window, local hours 0–23. */
    startHour: number
    endHour: number
    timezone: string
}

/** One ICP from the report, turned into a campaign brief. */
export interface IcpCandidate {
    /** Stable across report versions — a campaign's lineage hangs off it. */
    key: string
    persona: string
    icon: string
    buyingRole: string
    titles: string[]
    /** "Mid-market 51–500" */
    segmentLabel: string
    /** "Europe" or "Germany, Poland" */
    marketLabel: string
    countryCodes: string[]
    industries: string[]
    /** "IT Director / CIO · Mid-market 51–500 · Europe" */
    name: string
    leadCount: number
}

export interface Lead {
    id: string
    name: string
    initials: string
    title: string
    company: string
    industry: string
    companySize: string
    country: string
    countryCode: string
}

/**
 * A campaign the user has acted on. Drafts straight from the report are not
 * stored — they are derived from the current report — so only launched
 * campaigns and refreshed versions awaiting approval live here.
 */
export interface StoredCampaign {
    id: string
    icpKey: string
    name: string
    persona: string
    icon: string
    buyingRole: string
    segmentLabel: string
    marketLabel: string
    countryCodes: string[]
    industries: string[]
    titles: string[]
    /** 1 for the first run; each pipeline refresh starts the next version. */
    version: number
    parentId: string | null
    /** Set on the old version once a refresh has replaced it. */
    supersededBy: string | null
    status: 'draft' | 'live' | 'paused'
    createdAt: number
    launchedAt: number | null
    /** Active (unpaused) time already banked, in ms. */
    activeMs: number
    /** When the current live stretch began; null unless live. */
    resumedAt: number | null
    leadSeed: string
    leadCount: number
    excludedLeadIds: string[]
    schedule: CampaignSchedule
    senderIds: string[]
    /** What this version changed after the previous run. */
    learnings: string[]
}

/** What the UI shows, folding in report and sender state. */
export type CampaignPhase =
    | 'generating'      // report (re)generating — the brief is being rebuilt
    | 'needs-sender'    // ready, but no LinkedIn sender to send from
    | 'awaiting-approval'
    | 'live'
    | 'paused'
    | 'drained'         // every lead worked — refresh to run a new version

/** A campaign as every screen sees it: drafts and stored ones alike. */
export interface CampaignView extends StoredCampaign {
    phase: CampaignPhase
    isDraft: boolean
}
