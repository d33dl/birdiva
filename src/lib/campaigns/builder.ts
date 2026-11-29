import type { CampaignRow } from '@/types/campaigns'
import type { CampaignSim } from './simulate'
import type { Sender, StoredCampaign } from './types'

/**
 * An auto-campaign in the shape the existing campaign table and sequence
 * builder read, with numbers from the campaign engine.
 */
export function toCampaignRow(
    c: StoredCampaign,
    senders: Sender[],
    sim: CampaignSim | null,
    extraTags: string[] = []
): CampaignRow {
    const t = sim?.totals
    const leads = c.leadCount - c.excludedLeadIds.length
    const failed = sim ? sim.outcomes.filter((o) => o.stage === 'no-response').length : 0
    const done = sim ? sim.outcomes.filter((o) => o.stage === 'replied' || o.stage === 'no-response').length : 0
    return {
        id: c.id,
        name: c.name,
        active: c.status === 'live',
        senders: senders
            .filter((s) => c.senderIds.includes(s.id))
            .map((s) => ({ id: s.id, name: s.name, avatarUrl: null, company: s.headline.replace(/^.* at /, '') })),
        tags: extraTags.map((label) => ({ id: label, label })),
        connectionStats: { sent: t?.invited ?? 0, connected: t?.connected ?? 0, conversionRate: t?.acceptRate ?? 0 },
        messagingStats: { sent: t?.messaged ?? 0, replied: t?.replied ?? 0, conversionRate: t?.replyRate ?? 0 },
        contactStats: { inProgress: Math.max(0, leads - done - failed), done, failed },
        contactList: {
            name: `${c.persona} · ${c.marketLabel}`,
            linkedInContacts: leads,
            companies: leads,
        },
    }
}
