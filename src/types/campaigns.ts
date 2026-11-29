// ─── Campaign list types ──────────────────────────────────────────────────────
// API: GET /api/automation/campaigns/list → CampaignRow[]

export interface CampaignSender {
    id: string
    name: string
    avatarUrl: string | null
    company?: string
}

export interface CampaignContactList {
    name: string
    linkedInContacts: number
    companies: number
}

export interface CampaignTag {
    id: string
    label: string
}

export interface ConnectionStats {
    sent: number
    connected: number
    conversionRate: number   // fraction 0–1, e.g. 0.04 → "4%"
}

export interface MessagingStats {
    sent: number
    replied: number
    conversionRate: number
}

export interface ContactStats {
    inProgress: number
    done: number
    failed: number
}

export interface CampaignRow {
    id: string
    name: string
    active: boolean
    senders: CampaignSender[]
    tags: CampaignTag[]
    connectionStats: ConnectionStats
    messagingStats: MessagingStats
    contactStats: ContactStats
    contactList?: CampaignContactList
    /** Locks the on/off toggle, e.g. for a finished campaign. */
    toggleDisabled?: boolean
}
