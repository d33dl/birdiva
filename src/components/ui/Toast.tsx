import { type ReactNode } from 'react'

export type ToastState = 'neutral' | 'success' | 'warning' | 'error'

interface ToastProps {
    state?: ToastState
    title: string
    description?: string
    action?: ReactNode
    onClose?: () => void
}

const dotColor: Record<ToastState, string> = {
    neutral:  'transparent',
    success:  '#41dbb6',
    warning:  '#ffce6f',
    error:    '#ff6f9a',
}

export function Toast({ state = 'neutral', title, description, action, onClose }: ToastProps) {
    return (
        <div
            className="flex items-start gap-3 w-full max-w-[336px] rounded-[12px] bg-white px-4 py-3"
            style={{ boxShadow: '0 4px 12px 0 rgba(0,0,0,0.12)' }}
            role="status"
        >
            {/* Status dot */}
            <span
                className="shrink-0 mt-[6px] rounded-full"
                style={{
                    width: 8,
                    height: 8,
                    backgroundColor: dotColor[state],
                    boxShadow: state === 'neutral' ? 'none' : undefined,
                }}
            />
            <div className="flex-1 min-w-0">
                <p className="text-[15px] leading-[22px]" style={{ color: '#2e2a41' }}>
                    {title}
                </p>
                {description && (
                    <p className="text-[13px] leading-[20px] mt-0.5" style={{ color: '#7e7c8b' }}>
                        {description}
                    </p>
                )}
                {action && <div className="mt-2">{action}</div>}
            </div>
            {onClose && (
                <button
                    onClick={onClose}
                    aria-label="Dismiss"
                    className="shrink-0 mt-px transition-colors"
                    style={{ color: '#7e7c8b' }}
                >
                    <span
                        className="material-symbols-rounded"
                        style={{ fontSize: 16, fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 16", lineHeight: 1, display: 'block' }}
                    >
                        close
                    </span>
                </button>
            )}
        </div>
    )
}
