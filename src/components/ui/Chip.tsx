import type { ReactNode } from 'react'
import { Icon } from './Icon'

export type ChipTone = 'default' | 'accent' | 'success'
export type ChipSize = 'md' | 'sm'

export interface ChipProps {
    children: ReactNode
    tone?: ChipTone
    /** `sm` is a compact counter-style chip for dense headers. */
    size?: ChipSize
    /** Renders a leading element, e.g. a <CircleFlag />. */
    leading?: ReactNode
    /** Makes the whole chip actionable — renders as a button. */
    onClick?: () => void
    /** Renders a trailing element, e.g. an edit icon. */
    trailing?: ReactNode
    title?: string
    /** Toggle state for a clickable chip used as a filter or tab. */
    pressed?: boolean
    /** Shows a remove affordance when provided. */
    onRemove?: () => void
    removeLabel?: string
    className?: string
}

const TONE: Record<ChipTone, { bg: string; fg: string }> = {
    default: { bg: '#f4f2ff', fg: '#2e2a41' },
    accent: { bg: '#e9e5ff', fg: '#7b61ff' },
    success: { bg: 'rgba(65,219,182,0.12)', fg: '#1c8f78' },
}

/** Compact, optionally removable tag. */
export function Chip({
    children,
    tone = 'default',
    size = 'md',
    leading,
    trailing,
    onClick,
    title,
    onRemove,
    removeLabel,
    pressed,
    className = '',
}: ChipProps) {
    const { bg, fg } = TONE[tone]
    const Tag = onClick ? 'button' : 'span'

    return (
        <Tag
            className={`ui-chip ui-chip--${size}${onClick ? ' ui-chip--clickable' : ''} ${className}`}
            style={{ backgroundColor: bg, color: fg }}
            onClick={onClick}
            title={title}
            {...(onClick ? { type: 'button' as const, 'aria-pressed': pressed } : {})}
        >
            {leading}
            <span>{children}</span>
            {trailing}
            {onRemove && (
                <button
                    type="button"
                    className="ui-chip-remove"
                    onClick={onRemove}
                    aria-label={removeLabel ?? `Remove ${typeof children === 'string' ? children : 'item'}`}
                >
                    <Icon name="close" size={14} />
                </button>
            )}
        </Tag>
    )
}
