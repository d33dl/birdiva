// StatCard — reusable metric card used on the Dashboard and anywhere else
// stats are shown. Two display modes:
//   plain       — big number + label
//   with rate   — big number + green conversion badge + label
//
// Figma: bg-white, p-20, rounded-8, flex-1, gap-4, max-h-104

interface StatCardProps {
    value: number
    label: string
    /** Fraction 0–1. When provided renders the "24%" conversion badge. */
    rate?: number
    className?: string
}

function formatRate(rate: number): string {
    const pct = rate * 100
    // Show one decimal only when needed (e.g. 30.1%, not 24.0%)
    return pct % 1 === 0 ? `${pct}%` : `${pct.toFixed(1)}%`
}

export function StatCard({ value, label, rate, className = '' }: StatCardProps) {
    return (
        <div
            className={className}
            style={{
                backgroundColor: '#ffffff',
                borderRadius: 8,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                flex: '1 0 0',
                minWidth: 0,
                overflow: 'hidden',
                maxHeight: 104,
                fontFamily: '"Google Sans Flex", sans-serif',
            }}
        >
            {/* Number row — includes conversion badge when rate is provided */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <span
                    style={{
                        fontSize: 'var(--text-h2-size)',
                        fontWeight: 'var(--text-h2-weight)',
                        lineHeight: 'var(--text-h2-lh)',
                        color: '#2e2a41',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {value.toLocaleString()}
                </span>
                {rate !== undefined && (
                    <span
                        style={{
                            backgroundColor: 'rgba(65, 219, 182, 0.1)',
                            borderRadius: 8,
                            height: 32,
                            padding: '4px 8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 'var(--text-body-default-size)',
                            lineHeight: 'var(--text-body-default-lh)',
                            color: '#2e2a41',
                            whiteSpace: 'nowrap',
                            flexShrink: 0,
                        }}
                    >
                        {formatRate(rate)}
                    </span>
                )}
            </div>

            {/* Label */}
            <span
                style={{
                    fontSize: 'var(--text-body-default-size)',
                    lineHeight: 'var(--text-body-default-lh)',
                    color: '#2e2a41',
                }}
            >
                {label}
            </span>
        </div>
    )
}
