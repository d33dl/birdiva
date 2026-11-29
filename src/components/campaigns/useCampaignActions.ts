'use client'

import { useRouter } from 'next/navigation'
import { campaignCandidates } from '@/lib/campaigns/icps'
import { learningsFrom, type CampaignSim } from '@/lib/campaigns/simulate'
import { useCampaigns } from '@/lib/campaigns/store'
import { useOnboarding } from '@/lib/onboarding/store'
import type { CampaignView } from '@/lib/campaigns/types'

/** Pause, resume and refresh — shared by the list, detail and dashboard. */
export function useCampaignActions() {
    const router = useRouter()
    const pause = useCampaigns((s) => s.pause)
    const resume = useCampaigns((s) => s.resume)
    const refresh = useCampaigns((s) => s.refreshPipeline)
    const targeting = useOnboarding((s) => s.generatedWith ?? s.targeting)

    return {
        pause,
        resume,
        /** Where to review and start a campaign that is waiting for approval. */
        launchHref: (v: CampaignView) =>
            v.id.startsWith('draft-') ? `/automation/launch?icp=${v.icpKey}` : `/automation/launch?campaign=${v.id}`,
        /**
         * Starts the next version: a fresh list from the same ICP and markets,
         * with what this run learned. The drained run keeps its own numbers.
         */
        refreshPipeline: (v: CampaignView, sim: CampaignSim) => {
            const size = campaignCandidates(targeting).find((c) => c.key === v.icpKey)?.leadCount ?? v.leadCount
            const id = refresh(v.id, learningsFrom(v, sim), size)
            if (id) router.push(`/automation/launch?campaign=${id}`)
        },
    }
}
