'use client'

import { useEffect, useMemo, useState } from 'react'
import { useOnboarding } from '@/lib/onboarding/store'
import { TOTAL_GENERATION_MS, TOTAL_REGENERATION_MS, companyNameFrom } from '@/lib/mock-data/onboarding'
import { campaignCandidates } from './icps'
import { buildLeads } from './leads'
import { hash } from './random'
import { simulate, type CampaignSim } from './simulate'
import { DEFAULT_SCHEDULE, useCampaigns } from './store'
import type { CampaignView, Lead, StoredCampaign } from './types'

/** Re-render on an interval so live campaigns visibly progress. */
export function useNow(intervalMs = 1000): number {
    const [now, setNow] = useState(() => Date.now())
    useEffect(() => {
        const id = window.setInterval(() => setNow(Date.now()), intervalMs)
        return () => window.clearInterval(id)
    }, [intervalMs])
    return now
}

const leadCache = new Map<string, Lead[]>()

/** A campaign's full lead list (before exclusions). Cached per seed. */
export function leadsFor(c: StoredCampaign): Lead[] {
    const key = `${c.leadSeed}|${c.leadCount}`
    let leads = leadCache.get(key)
    if (!leads) {
        leads = buildLeads(c)
        leadCache.set(key, leads)
    }
    return leads
}

/**
 * The signed-in customer, once both stores have loaded. Campaign screens only
 * show the customer's own data after the GTM report is unlocked.
 */
export function useCustomerSession() {
    const onboardingReady = useOnboarding((s) => s.hydrated)
    const campaignsReady = useCampaigns((s) => s.hydrated)
    const hasGenerated = useOnboarding((s) => s.hasGenerated)
    const unlocked = useOnboarding((s) => s.unlocked)
    const source = useOnboarding((s) => s.source)
    const user = useOnboarding((s) => s.user)
    return {
        ready: onboardingReady && campaignsReady,
        active: hasGenerated && unlocked,
        companyName: companyNameFrom(source),
        user,
    }
}

export interface CampaignModel {
    views: CampaignView[]
    sims: Record<string, CampaignSim>
    now: number
}

/**
 * Every campaign the customer has: drafts derived from the current report (one
 * per ICP that has not launched yet) plus everything launched or refreshed.
 */
export function useCampaignModel(intervalMs = 1000): CampaignModel {
    const now = useNow(intervalMs)
    const generatedWith = useOnboarding((s) => s.generatedWith)
    const targeting = useOnboarding((s) => s.targeting)
    const reportVersion = useOnboarding((s) => s.reportVersion)
    const startedAt = useOnboarding((s) => s.generationStartedAt)
    const hasGenerated = useOnboarding((s) => s.hasGenerated)
    // The report page finishes a run; campaigns stop waiting once the scripted run would be done,
    // even if the user has left the report.
    const runMs = (hasGenerated ? TOTAL_REGENERATION_MS : TOTAL_GENERATION_MS) + 1000
    const generating = startedAt !== null && now - startedAt < runMs
    const stored = useCampaigns((s) => s.campaigns)
    const senders = useCampaigns((s) => s.senders)
    const draftExclusions = useCampaigns((s) => s.draftExclusions)

    const basis = generatedWith ?? targeting

    const drafts = useMemo<StoredCampaign[]>(() => {
        const taken = new Set(stored.map((c) => c.icpKey))
        const basisKey = hash(JSON.stringify(basis)).toString(36)
        return campaignCandidates(basis)
            .filter((cand) => !taken.has(cand.key))
            .map((cand) => {
                const id = `draft-${cand.key}`
                return {
                    id,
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
                    status: 'draft' as const,
                    createdAt: 0,
                    launchedAt: null,
                    activeMs: 0,
                    resumedAt: null,
                    // A new report version rebuilds the list.
                    leadSeed: `${cand.key}:r${reportVersion}:${basisKey}`,
                    leadCount: cand.leadCount,
                    excludedLeadIds: draftExclusions[id] ?? [],
                    schedule: DEFAULT_SCHEDULE,
                    senderIds: [],
                    learnings: [],
                }
            })
    }, [stored, basis, reportVersion, draftExclusions])

    return useMemo(() => {
        const sims: Record<string, CampaignSim> = {}
        const views: CampaignView[] = []
        const hasSender = senders.length > 0

        for (const c of drafts) {
            views.push({
                ...c,
                isDraft: true,
                phase: generating ? 'generating' : hasSender ? 'awaiting-approval' : 'needs-sender',
            })
        }
        for (const c of stored) {
            const sim = simulate(c, leadsFor(c), now)
            sims[c.id] = sim
            const phase =
                c.status === 'draft'
                    ? hasSender
                        ? 'awaiting-approval'
                        : 'needs-sender'
                    : sim.drained
                      ? 'drained'
                      : c.status
            views.push({ ...c, isDraft: c.status === 'draft', phase })
        }
        return { views, sims, now }
    }, [drafts, stored, senders.length, generating, now])
}
