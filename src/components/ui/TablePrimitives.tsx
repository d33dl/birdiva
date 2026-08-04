// ─── Shared table primitives ──────────────────────────────────────────────────
// Used by SenderTable (dashboard), CampaignTable (automation), and contacts pages.

export const TABLE_ROW_HEIGHT = 56
export const TABLE_BORDER = '1px solid #e9e5ff'

export function formatRate(rate: number): string {
    const pct = rate * 100
    return pct % 1 === 0 ? `${pct}%` : `${pct.toFixed(1)}%`
}

/** Plain number cell content — rendered in caption-lg style. */
export function TableNum({ value }: { value: number }) {
    return (
        <span style={{
            fontSize: 'var(--text-caption-lg-size)',
            lineHeight: 'var(--text-caption-lg-lh)',
            color: '#2e2a41',
            whiteSpace: 'nowrap',
        }}>
            {value.toLocaleString()}
        </span>
    )
}

/** Tag pill — used in campaign and contact list tables. */
export function TableTagPill({ label }: { label: string }) {
    return (
        <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            height: 20,
            padding: '0 4px',
            backgroundColor: '#fbfaff',
            borderRadius: 4,
            fontSize: 'var(--text-caption-sm-size)',
            lineHeight: 'normal',
            color: '#2e2a41',
            whiteSpace: 'nowrap',
            flexShrink: 0,
        }}>
            {label}
        </span>
    )
}

/** Score badge — green tint pill, same visual as TableRateBadge. */
export function TableScoreBadge({ score }: { score: number }) {
    return (
        <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: 20,
            padding: 4,
            backgroundColor: 'rgba(65,219,182,0.1)',
            borderRadius: 4,
            fontSize: 11,
            lineHeight: 'normal',
            color: '#2e2a41',
            flexShrink: 0,
        }}>
            {score}
        </span>
    )
}

/**
 * Percentage badge.
 * Green  (rgba(65,219,182,0.1))  when rate ≥ 0.20
 * Yellow (rgba(255,206,111,0.1)) when rate < 0.20
 */
export function TableRateBadge({ rate }: { rate: number }) {
    const bg = rate >= 0.20 ? 'rgba(65,219,182,0.1)' : 'rgba(255,206,111,0.1)'
    return (
        <span style={{
            backgroundColor: bg,
            height: 20,
            padding: 4,
            borderRadius: 4,
            fontSize: 'var(--text-caption-sm-size)',
            lineHeight: 'normal',
            color: '#2e2a41',
            display: 'inline-flex',
            alignItems: 'center',
            flexShrink: 0,
            whiteSpace: 'nowrap',
        }}>
            {formatRate(rate)}
        </span>
    )
}
