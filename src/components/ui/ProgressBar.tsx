export interface ProgressBarProps {
    /** 0–100. */
    value: number
    label?: string
    /** Shows the rounded percentage to the right of the track. */
    showValue?: boolean
}

/** Determinate progress track. */
export function ProgressBar({ value, label, showValue = false }: ProgressBarProps) {
    const clamped = Math.max(0, Math.min(100, value))

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div
                role="progressbar"
                aria-valuenow={Math.round(clamped)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={label}
                style={{
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: '#f4f2ff',
                    overflow: 'hidden',
                }}
            >
                <div
                    className="ui-progress-fill"
                    style={{
                        width: `${clamped}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: 'linear-gradient(90deg, #7b61ff, #41dbb6)',
                    }}
                />
            </div>
            {showValue && (
                <span style={{ fontSize: 12, color: '#7e7c8b', textAlign: 'right' }}>
                    {Math.round(clamped)}%
                </span>
            )}
        </div>
    )
}
