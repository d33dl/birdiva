import type { ReactNode } from 'react'
import { Icon } from './Icon'

export type NoteTone = 'muted' | 'info' | 'success' | 'warning' | 'error'

export interface NoteProps {
    children: ReactNode
    tone?: NoteTone
    /** Material symbol. Each tone has a sensible default. */
    icon?: string
    /** Sets role="alert" for errors and warnings, role="status" otherwise. */
    live?: boolean
    className?: string
}

const DEFAULT_ICON: Record<NoteTone, string> = {
    muted: 'info',
    info: 'info',
    success: 'check_circle',
    warning: 'error',
    error: 'error',
}

/**
 * Small icon-led explanatory line. Replaces the half-dozen bespoke note styles
 * that had accumulated across onboarding and settings.
 */
export function Note({ children, tone = 'muted', icon, live = false, className = '' }: NoteProps) {
    const role = live ? (tone === 'error' || tone === 'warning' ? 'alert' : 'status') : undefined

    return (
        <p className={`ui-note ui-note--${tone} ${className}`} role={role}>
            <Icon name={icon ?? DEFAULT_ICON[tone]} size={16} />
            <span>{children}</span>
        </p>
    )
}
