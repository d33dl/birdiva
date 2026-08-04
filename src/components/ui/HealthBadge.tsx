// HealthBadge — account health status indicator used in the sender table.
// Colors map to existing CSS var tokens:
//   healthy     → #41dbb6  (--color-icon-success / green)
//   shadow-ban  → #ffce6f  (--color-icon-warning / yellow)
//   restricted  → #ff6f9a  (--color-icon-error   / pink-red)
//   banned      → #2e2a41  (--color-dark, white text)
//
// Figma: h-20, p-4, rounded-4, 11px Google Sans Flex Regular, text #2e2a41 (except banned)

import type { HealthStatus } from '@/types/dashboard'

const HEALTH_CONFIG: Record<HealthStatus, { bg: string; color: string; label: string }> = {
    'healthy':    { bg: '#41dbb6', color: '#2e2a41', label: 'Healthy' },
    'shadow-ban': { bg: '#ffce6f', color: '#2e2a41', label: 'Shadow-ban' },
    'restricted': { bg: '#ff6f9a', color: '#2e2a41', label: 'Restricted' },
    'banned':     { bg: '#2e2a41', color: '#ffffff', label: 'Banned' },
}

interface HealthBadgeProps {
    status: HealthStatus
    className?: string
}

export function HealthBadge({ status, className = '' }: HealthBadgeProps) {
    const { bg, color, label } = HEALTH_CONFIG[status]
    return (
        <span
            className={className}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 20,
                padding: 4,
                borderRadius: 4,
                backgroundColor: bg,
                color,
                fontSize: 'var(--text-caption-sm-size)',
                lineHeight: 'normal',
                fontFamily: '"Google Sans Flex", sans-serif',
                whiteSpace: 'nowrap',
            }}
        >
            {label}
        </span>
    )
}
