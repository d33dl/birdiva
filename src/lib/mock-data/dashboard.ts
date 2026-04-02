import type { Campaign, DashboardData } from '@/types/dashboard'

// ─── Campaigns ────────────────────────────────────────────────────────────────
// API: GET /api/automation/campaigns
// Auth: bearer token (user session)
// Response: Campaign[]

export const MOCK_CAMPAIGNS: Campaign[] = [
    { id: 'c1', name: 'Q1 SaaS Outreach' },
    { id: 'c2', name: 'Enterprise Decision Makers' },
    { id: 'c3', name: 'Series B Founders' },
    { id: 'c4', name: 'HR Tech Leaders' },
]

// ─── Dashboard data ───────────────────────────────────────────────────────────
// API: GET /api/automation/dashboard
// Auth: bearer token (user session)
// Query params:
//   campaignId  — string | undefined  (omit → aggregate all campaigns)
//   from        — ISO 8601 string     e.g. "2025-02-21"
//   to          — ISO 8601 string     e.g. "2026-03-22"
// Response: DashboardData

export const MOCK_DASHBOARD_DATA: DashboardData = {
    // ── Aggregate totals ──────────────────────────────────────────────────────
    // API field: DashboardData.totalStats
    totalStats: {
        connectionsSent: 4569,
        connectionsAccepted: 1994,
        connectionsAcceptedRate: 0.437,
        messagesSent: 5986,
        messagesReplied: 2434,
        messagesRepliedRate: 0.406,
    },

    // ── Area chart — weekly data points ──────────────────────────────────────
    // API field: DashboardData.chartData
    // Ordered oldest → newest. x-axis label = "week".
    chartData: [
        { week: 'Jan 6',  connectionsSent: 480, connectionsAccepted: 198, messagesSent: 620,  messagesReplied: 241 },
        { week: 'Jan 13', connectionsSent: 532, connectionsAccepted: 224, messagesSent: 710,  messagesReplied: 285 },
        { week: 'Jan 20', connectionsSent: 498, connectionsAccepted: 210, messagesSent: 680,  messagesReplied: 264 },
        { week: 'Jan 27', connectionsSent: 601, connectionsAccepted: 258, messagesSent: 790,  messagesReplied: 320 },
        { week: 'Feb 3',  connectionsSent: 556, connectionsAccepted: 243, messagesSent: 740,  messagesReplied: 298 },
        { week: 'Feb 10', connectionsSent: 620, connectionsAccepted: 279, messagesSent: 820,  messagesReplied: 340 },
        { week: 'Feb 17', connectionsSent: 589, connectionsAccepted: 261, messagesSent: 775,  messagesReplied: 318 },
        { week: 'Feb 24', connectionsSent: 693, connectionsAccepted: 321, messagesSent: 851,  messagesReplied: 368 },
    ],

    // ── Sender rows ───────────────────────────────────────────────────────────
    // API field: DashboardData.senders
    // avatarUrl: LinkedIn photo URL (null → initials fallback)
    // health: set by Birdiva's account health detection engine
    senders: [
        {
            id: 's1',
            name: 'Alexandra Johnson',
            avatarUrl: '/avatars/avatar-round-1.png',
            campaignName: 'Q1 SaaS Outreach',
            health: 'healthy',              // API field: SenderRow.health (detection engine)
            stats: {
                connectionsSent: 1376,
                connectionsAccepted: 602,
                connectionsAcceptedRate: 0.437,
                messagesSent: 1580,
                messagesReplied: 641,
                messagesRepliedRate: 0.406,
            },
        },
        {
            id: 's2',
            name: 'Marcus Rivera',
            avatarUrl: '/avatars/avatar-round.png',
            campaignName: 'Enterprise Decision Makers',
            health: 'shadow-ban',
            stats: {
                connectionsSent: 1102,
                connectionsAccepted: 480,
                connectionsAcceptedRate: 0.436,
                messagesSent: 1480,
                messagesReplied: 598,
                messagesRepliedRate: 0.404,
            },
        },
        {
            id: 's3',
            name: 'Priya Sharma',
            avatarUrl: '/avatars/avatar-round-2.png',
            campaignName: 'Series B Founders',
            health: 'shadow-ban',
            stats: {
                connectionsSent: 1044,
                connectionsAccepted: 451,
                connectionsAcceptedRate: 0.432,
                messagesSent: 1426,
                messagesReplied: 576,
                messagesRepliedRate: 0.404,
            },
        },
        {
            id: 's4',
            name: 'Tom Eriksson',
            avatarUrl: '/avatars/avatar-round4.png',
            campaignName: 'HR Tech Leaders',
            health: 'restricted',
            stats: {
                connectionsSent: 1047,
                connectionsAccepted: 461,
                connectionsAcceptedRate: 0.440,
                messagesSent: 1500,
                messagesReplied: 619,
                messagesRepliedRate: 0.413,
            },
        },
    ],
}

// ─── Per-campaign filtered mock ───────────────────────────────────────────────
// Used in the dashboard page when a specific campaign is selected.
// In production replace with an API call using the campaignId param.
export function getMockDataForCampaign(campaignId: string): DashboardData {
    const sender = MOCK_DASHBOARD_DATA.senders.find(s => {
        const campaign = MOCK_CAMPAIGNS.find(c => c.id === campaignId)
        return campaign && s.campaignName === campaign.name
    })
    if (!sender) return MOCK_DASHBOARD_DATA

    return {
        totalStats: sender.stats,
        chartData: MOCK_DASHBOARD_DATA.chartData.map(p => ({
            week: p.week,
            connectionsSent: Math.round(p.connectionsSent * 0.25),
            connectionsAccepted: Math.round(p.connectionsAccepted * 0.25),
            messagesSent: Math.round(p.messagesSent * 0.25),
            messagesReplied: Math.round(p.messagesReplied * 0.25),
        })),
        senders: [sender],
    }
}
