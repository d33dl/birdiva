import { Drawer } from '@/components/ui/Drawer'
import { Icon } from '@/components/ui/Icon'

// ─── Types ────────────────────────────────────────────────────────────────────

export type CampaignTemplateId = 'connect-followup' | 'manual'

interface NewCampaignDrawerProps {
    open: boolean
    onClose: () => void
    /** Called with the chosen template id when a card is clicked. */
    onSelectTemplate: (id: CampaignTemplateId) => void
}

// ─── Template definitions ─────────────────────────────────────────────────────

const TEMPLATES: {
    id: CampaignTemplateId
    icon: string
    title: string
    description: string
}[] = [
    {
        id: 'connect-followup',
        icon: 'mark_email_read',
        title: 'Connect and follow-up with a message',
        description: 'After a successful connect send a message',
    },
    {
        id: 'manual',
        icon: 'discover_tune',
        title: 'Create automation from scratch',
        description: 'Build your own automation manually',
    },
]

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Drawer content for creating a new campaign.
 * Shows automation templates — clicking any card selects that template.
 *
 * Props:
 *   open               — controls drawer visibility
 *   onClose            — called on backdrop / close-button click
 *   onSelectTemplate   — called with the chosen template id
 */
export function NewCampaignDrawer({ open, onClose, onSelectTemplate }: NewCampaignDrawerProps) {
    return (
        <Drawer open={open} onClose={onClose} title="Automation templates">
            {TEMPLATES.map(template => (
                <button
                    key={template.id}
                    type="button"
                    aria-label={template.title}
                    onClick={() => onSelectTemplate(template.id)}
                    style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e9e5ff',
                        borderRadius: 8,
                        padding: 'var(--spacing-l)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--spacing-m)',
                        width: '100%',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontFamily: '"Google Sans Flex", sans-serif',
                        transition: 'border-color 150ms, box-shadow 150ms',
                    }}
                    onMouseEnter={e => {
                        const el = e.currentTarget
                        el.style.borderColor = '#c7bfe9'
                        el.style.boxShadow = '0 2px 8px rgba(123,97,255,0.08)'
                    }}
                    onMouseLeave={e => {
                        const el = e.currentTarget
                        el.style.borderColor = '#e9e5ff'
                        el.style.boxShadow = 'none'
                    }}
                >
                    {/* Icon + text row */}
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-m)', cursor: 'pointer' }}>
                        <div style={{
                            backgroundColor: '#fbfaff',
                            padding: 'var(--spacing-m)',
                            borderRadius: 8,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            cursor: 'pointer',
                        }}>
                            <Icon name={template.icon} size={24} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)', cursor: 'pointer' }}>
                            <span style={{
                                fontSize: 18,
                                lineHeight: '26px',
                                color: '#2e2a41',
                                fontWeight: 400,
                                cursor: 'pointer',
                            }}>
                                {template.title}
                            </span>
                            <span style={{
                                fontSize: 'var(--text-caption-lg-size)',
                                lineHeight: 'var(--text-caption-lg-lh)',
                                color: '#7e7c8b',
                                cursor: 'pointer',
                            }}>
                                {template.description}
                            </span>
                        </div>
                    </div>

                    {/* Start CTA — visual only; the whole card is the interactive element */}
                    <div style={{
                        backgroundColor: '#e9e5ff',
                        padding: 'var(--spacing-l) var(--spacing-xl)',
                        borderRadius: 8,
                        textAlign: 'center',
                        fontSize: 'var(--text-body-default-size)',
                        fontWeight: 500,
                        lineHeight: '20px',
                        color: '#7b61ff',
                        width: '100%',
                        boxSizing: 'border-box',
                    }}>
                        Start
                    </div>
                </button>
            ))}
        </Drawer>
    )
}
