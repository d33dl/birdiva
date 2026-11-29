'use client'

import { useRouter } from 'next/navigation'
import { CampaignTable } from '@/components/automation/CampaignTable'
import { toCampaignRow } from '@/lib/campaigns/builder'
import type { CampaignSim } from '@/lib/campaigns/simulate'
import { useCampaigns } from '@/lib/campaigns/store'
import type { CampaignView } from '@/lib/campaigns/types'
import { useCampaignActions } from './useCampaignActions'

/**
 * Launched auto-campaigns in the app's standard campaign table. The toggle
 * pauses and resumes; finished runs are locked and offer a pipeline refresh.
 */
export function LaunchedCampaignsTable({ views, sims }: { views: CampaignView[]; sims: Record<string, CampaignSim> }) {
    const router = useRouter()
    const senders = useCampaigns((s) => s.senders)
    const actions = useCampaignActions()
    const byId = new Map(views.map((v) => [v.id, v]))

    const rows = views.map((v) => {
        const finished = v.phase === 'drained'
        const status = v.supersededBy ? 'Replaced' : finished ? 'Drained' : v.phase === 'paused' ? 'Paused' : null
        // Every campaign shares the report's size band: the table names them by persona and tags the market.
        const tags = [v.marketLabel, ...(status ? [status] : [])]
        const name = `${v.persona}${v.version > 1 ? ` · v${v.version}` : ''}`
        const row = toCampaignRow(v, senders, sims[v.id] ?? null, tags)
        // A finished run is off for good: show the toggle off and locked.
        return { ...row, name, active: row.active && !finished, toggleDisabled: finished }
    })

    return (
        <CampaignTable
            campaigns={rows}
            onToggleActive={(id, active) => (active ? actions.resume(id) : actions.pause(id))}
            getHref={(id) => `/automation/campaigns/${id}`}
            menuItems={(row) => {
                const v = byId.get(row.id)
                const items = [
                    { label: 'Open', onClick: () => router.push(`/automation/campaigns/${row.id}`) },
                    { label: 'View sequence', onClick: () => router.push(`/automation/builder?campaign=${row.id}`) },
                ]
                if (v && v.phase === 'drained' && !v.supersededBy && sims[v.id]) {
                    items.push({ label: 'Refresh pipeline', onClick: () => actions.refreshPipeline(v, sims[v.id]) })
                }
                return items
            }}
        />
    )
}
