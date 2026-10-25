import type { CSSProperties, ElementType, ReactNode } from 'react'

export type CardPadding = 'none' | 'sm' | 'md' | 'lg'
export type CardTone = 'default' | 'muted' | 'accent'

export interface CardProps {
    padding?: CardPadding
    tone?: CardTone
    /** Gap between stacked children, in pixels. */
    gap?: number
    /** Element to render as — e.g. 'form' or 'section'. Defaults to 'div'. */
    as?: ElementType
    className?: string
    style?: CSSProperties
    children: ReactNode
    /** Forwarded to the rendered element (onSubmit, id, aria-*, …). */
    [key: string]: unknown
}

const PADDING: Record<CardPadding, number> = { none: 0, sm: 16, md: 20, lg: 28 }

const TONE: Record<CardTone, CSSProperties> = {
    default: { backgroundColor: '#ffffff', border: '1px solid #e9e5ff' },
    muted: { backgroundColor: '#fbfaff', border: '1px solid #e9e5ff' },
    accent: { backgroundColor: '#f4f2ff', border: '1px solid #e9e5ff' },
}

/** Surface container — the standard white/tinted panel used across the app. */
export function Card({
    padding = 'md',
    tone = 'default',
    gap,
    as: Tag = 'div',
    className = '',
    style,
    children,
    ...rest
}: CardProps) {
    return (
        <Tag
            className={className}
            style={{
                borderRadius: 16,
                padding: PADDING[padding],
                display: 'flex',
                flexDirection: 'column',
                gap,
                ...TONE[tone],
                ...style,
            }}
            {...rest}
        >
            {children}
        </Tag>
    )
}
