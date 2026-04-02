// ─── Health & Date types ───────────────────────────────────────────────────────

export type HealthStatus = 'healthy' | 'shadow-ban' | 'restricted' | 'banned'

export type DatePreset = 'last7' | 'last14' | 'last30' | 'last60' | 'last90' | 'between' | 'since'

export interface DateRange {
    preset: DatePreset
    from: Date
    to: Date
}

// ─── Campaign ─────────────────────────────────────────────────────────────────
// API: GET /api/automation/campaigns
// Response shape: Campaign[]

export interface Campaign {
    id: string
    name: string
}

// ─── Stats ────────────────────────────────────────────────────────────────────
// Shared shape for both aggregate totals and per-sender rows.
// Rate fields are 0–1 fractions (e.g. 0.24 rendered as "24%").

export interface SenderStats {
    connectionsSent: number
    connectionsAccepted: number
    connectionsAcceptedRate: number   // fraction: 0.24 → "24%"
    messagesSent: number
    messagesReplied: number
    messagesRepliedRate: number       // fraction: 0.301 → "30.1%"
}

// ─── Sender row ───────────────────────────────────────────────────────────────
// One row in the sender performance table.
// avatarUrl comes from LinkedIn when the user adds their profile in the
// "Connect senders" page. null → fall back to Avatar initials.

export interface SenderRow {
    id: string
    name: string                    // LinkedIn first + last name
    avatarUrl: string | null        // LinkedIn profile photo URL, or null
    campaignName: string            // the Automation campaign this sender runs
    health: HealthStatus
    stats: SenderStats
}

// ─── Dashboard payload ────────────────────────────────────────────────────────
// API: GET /api/automation/dashboard
// Query params:
//   campaignId? — omit for "all campaigns"
//   from        — ISO 8601 date string
//   to          — ISO 8601 date string
// Response shape: DashboardData

export interface DashboardData {
    totalStats: SenderStats         // aggregate across all senders in the selection
    chartData: WeeklyChartPoint[]   // ordered oldest → newest
    senders: SenderRow[]
}

// One data point for the area chart (x-axis label + all 4 metrics)
export interface WeeklyChartPoint {
    week: string                    // e.g. "Jan 6", "Jan 13" …
    connectionsSent: number
    connectionsAccepted: number
    messagesSent: number
    messagesReplied: number
    [key: string]: unknown          // satisfies recharts' Record<string, unknown> constraint
}
