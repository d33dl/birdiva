import type { CampaignRow } from '@/types/campaigns'

// ─── Campaign list ────────────────────────────────────────────────────────────
// API: GET /api/automation/campaigns/list
// Auth: bearer token (user session)
// Response: CampaignRow[]

export const MOCK_CAMPAIGNS_LIST: CampaignRow[] = [
    {
        id: 'c1',
        name: 'Abby campaign',
        active: true,
        senders: [
            { id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png', company: 'TechScale Inc.' },
            { id: 's2', name: 'Marcus Rivera',     avatarUrl: '/avatars/avatar-round.png',   company: 'GrowthLabs' },
        ],
        tags: [
            { id: 't1', label: 'Gosha' },
            { id: 't2', label: 'First' },
        ],
        connectionStats: { sent: 286, connected: 286, conversionRate: 0.04 },
        messagingStats:  { sent: 286, replied: 286,   conversionRate: 0.24 },
        contactStats:    { inProgress: 286, done: 286, failed: 286 },
        contactList:     { name: 'Abby CIS', linkedInContacts: 1240, companies: 186 },
    },
    {
        id: 'c2',
        name: 'Palex CIS',
        active: true,
        senders: [
            { id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png', company: 'TechScale Inc.' },
            { id: 's3', name: 'Priya Sharma',      avatarUrl: '/avatars/avatar-round-2.png', company: 'Nexgen Solutions' },
        ],
        tags: [
            { id: 't3', label: 'Nikola' },
        ],
        connectionStats: { sent: 286, connected: 182, conversionRate: 0.12 },
        messagingStats:  { sent: 182, replied: 56,    conversionRate: 0.31 },
        contactStats:    { inProgress: 104, done: 182, failed: 12 },
        contactList:     { name: 'Palex CIS', linkedInContacts: 340, companies: 212 },
    },
    {
        id: 'c3',
        name: 'Q1 SaaS Outreach',
        active: true,
        senders: [
            { id: 's2', name: 'Marcus Rivera', avatarUrl: '/avatars/avatar-round.png',   company: 'GrowthLabs' },
            { id: 's4', name: 'Tom Eriksson',  avatarUrl: '/avatars/avatar-round4.png',  company: 'Nordic Ventures' },
        ],
        tags: [
            { id: 't4', label: 'US' },
            { id: 't5', label: 'SaaS' },
        ],
        connectionStats: { sent: 412, connected: 198, conversionRate: 0.48 },
        messagingStats:  { sent: 198, replied: 82,    conversionRate: 0.41 },
        contactStats:    { inProgress: 120, done: 198, failed: 14 },
        contactList:     { name: 'Q1 SaaS Outreach', linkedInContacts: 890, companies: 134 },
    },
    {
        id: 'c4',
        name: 'Enterprise DM',
        active: false,
        senders: [
            { id: 's3', name: 'Priya Sharma', avatarUrl: '/avatars/avatar-round-2.png', company: 'Nexgen Solutions' },
        ],
        tags: [
            { id: 't6', label: 'EU' },
        ],
        connectionStats: { sent: 310, connected: 104, conversionRate: 0.34 },
        messagingStats:  { sent: 104, replied: 31,    conversionRate: 0.30 },
        contactStats:    { inProgress: 0, done: 104, failed: 8 },
        contactList:     { name: 'Enterprise DM', linkedInContacts: 310, companies: 89 },
    },
    {
        id: 'c5',
        name: 'Series B Founders',
        active: true,
        senders: [
            { id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png', company: 'TechScale Inc.' },
            { id: 's4', name: 'Tom Eriksson',      avatarUrl: '/avatars/avatar-round4.png',  company: 'Nordic Ventures' },
            { id: 's5', name: 'New Sender',        avatarUrl: '/avatars/avatar-round5.png',  company: 'Birdiva' },
        ],
        tags: [
            { id: 't7', label: 'VC' },
            { id: 't8', label: 'Warm' },
        ],
        connectionStats: { sent: 520, connected: 243, conversionRate: 0.47 },
        messagingStats:  { sent: 243, replied: 109,   conversionRate: 0.45 },
        contactStats:    { inProgress: 89, done: 243, failed: 22 },
        contactList:     { name: 'Series B Founders', linkedInContacts: 520, companies: 64 },
    },
]

// API: PATCH /api/automation/campaigns/:id
// Body: { active: boolean }
// Toggles campaign on/off
