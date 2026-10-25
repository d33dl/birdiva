import type { ReactNode } from 'react'
import { Card } from './Card'
import { Icon } from './Icon'

export type CalloutTone = 'accent' | 'warning'

export interface CalloutProps {
    title: ReactNode
    children: ReactNode
    tone?: CalloutTone
    icon?: string
    /** Rendered on the right — typically a single action. */
    action?: ReactNode
}

const TONE_ICON: Record<CalloutTone, string> = { accent: 'auto_mode', warning: 'error' }

/** Full-width banner explaining a page-level state, with an optional action. */
export function Callout({ title, children, tone = 'accent', icon, action }: CalloutProps) {
    return (
        <Card
            tone={tone === 'accent' ? 'accent' : 'default'}
            padding="md"
            className={`ui-callout ui-callout--${tone}`}
        >
            <span className="ui-callout-icon">
                <Icon name={icon ?? TONE_ICON[tone]} size={20} />
            </span>
            <span className="ui-callout-text">
                <strong>{title}</strong>
                <span>{children}</span>
            </span>
            {action && <span className="ui-callout-action">{action}</span>}
        </Card>
    )
}
