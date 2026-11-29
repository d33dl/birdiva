import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface DashboardEmptyStateProps {
    onCreateCampaign?: () => void
    /** Defaults describe a brand-new account; override for e.g. campaigns waiting for approval. */
    title?: string
    description?: string
    actionLabel?: string
    icon?: string
}

export function DashboardEmptyState({
    onCreateCampaign,
    title = 'You have no automation campaigns',
    description = 'Create your first campaign to start tracking connections, messages, and sender performance here.',
    actionLabel = 'Create one',
    icon = 'auto_mode',
}: DashboardEmptyStateProps) {
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                padding: 64,
                fontFamily: '"Google Sans Flex", sans-serif',
            }}
        >
            {/* Icon */}
            <div
                style={{
                    width: 64, height: 64, borderRadius: '50%',
                    backgroundColor: '#f4f2ff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
            >
                <Icon name={icon} size={32} className="text-[#7b61ff]" />
            </div>

            {/* Heading */}
            <p style={{
                fontSize: 'var(--text-h5-size)',
                fontWeight: 'var(--text-h5-weight)',
                lineHeight: 'var(--text-h5-lh)',
                color: '#2e2a41',
                margin: 0,
            }}>
                {title}
            </p>

            {/* Subtext */}
            <p style={{
                fontSize: 'var(--text-body-default-size)',
                lineHeight: 'var(--text-body-default-lh)',
                color: '#7e7c8b',
                margin: 0,
                textAlign: 'center',
                maxWidth: 360,
            }}>
                {description}
            </p>

            <Button variant="primary" onClick={onCreateCampaign}>
                {actionLabel}
            </Button>
        </div>
    )
}
