import type { CampaignView, Lead } from './types'
import type { CampaignSim, Sentiment } from './simulate'

/**
 * Inbox threads. In production these are pulled from GetSales, which runs the
 * LinkedIn sending; here they are built from the simulated replies.
 */

export interface ThreadMessage {
    id: string
    from: 'us' | 'them'
    text: string
    /** Campaign day, or epoch ms for messages the user typed. */
    day: number | null
    at: number | null
}

export interface InboxThread {
    id: string
    campaignId: string
    campaignName: string
    lead: Lead
    sentiment: Sentiment
    repliedDay: number
    messages: ThreadMessage[]
}

export const SENTIMENT_LABEL: Record<Sentiment, string> = {
    interested: 'Interested',
    question: 'Question',
    'not-now': 'Not now',
    referral: 'Referral',
}

const firstName = (name: string) => name.split(' ')[0]

function opener(c: CampaignView, lead: Lead, product: string): string {
    const first = firstName(lead.name)
    switch (c.icpKey) {
        case 'security-lead':
            return `Hi ${first}, a lot of security leads at companies the size of ${lead.company} are building their NIS2 evidence by hand right now. ${product} gives you signed, searchable logs from one place, so the audit pack takes minutes. Open to a short look?`
        case 'compliance-lead':
            return `Hi ${first}, when the auditors ask ${lead.company} to show access control and retention, how long does pulling the evidence take today? ${product} maps it to the framework for you. Happy to share how other ${lead.industry.toLowerCase()} teams do it.`
        case 'executive':
            return `Hi ${first}, NIS2 puts the risk sign-off on management, personally. ${product} closes that gap for a small fixed cost and gives you a board-ready answer. Worth 15 minutes?`
        default:
            return `Hi ${first}, IT teams at ${lead.company}'s size usually find NIS2 evidence lands on two or three people. ${product} turns it into one console with device-level pricing. Would a quick walkthrough be useful?`
    }
}

function reply(sentiment: Sentiment, lead: Lead): string {
    switch (sentiment) {
        case 'interested':
            return `Thanks for reaching out. Timing is actually good, we're reviewing this next quarter. Can you send a couple of slots for next week?`
        case 'question':
            return `Interesting. Roughly what would this cost for about ${lead.companySize.replace(/[^\d,]/g, '') || '300'} people, and does it work with what we already run?`
        case 'not-now':
            return `Not a priority for us before Q3. Feel free to check back then.`
        case 'referral':
            return `I'm not the right person for this. Our ${lead.title.includes('CIO') || lead.title.includes('IT') ? 'Head of Security' : 'IT Director'} owns it, I'll pass your note on.`
    }
}

/** Every reply a campaign has received, newest first. */
export function threadsFor(c: CampaignView, sim: CampaignSim, product: string): InboxThread[] {
    return sim.outcomes
        .filter((o) => o.stage === 'replied' && o.sentiment && o.repliedDay !== null && o.messagedDay !== null)
        .map((o) => ({
            id: `${c.id}:${o.lead.id}`,
            campaignId: c.id,
            campaignName: c.name,
            lead: o.lead,
            sentiment: o.sentiment as Sentiment,
            repliedDay: o.repliedDay as number,
            messages: [
                { id: 'm1', from: 'us' as const, text: opener(c, o.lead, product), day: o.messagedDay, at: null },
                { id: 'm2', from: 'them' as const, text: reply(o.sentiment as Sentiment, o.lead), day: o.repliedDay, at: null },
            ],
        }))
        .sort((a, b) => b.repliedDay - a.repliedDay)
}
