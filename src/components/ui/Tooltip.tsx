import { type ReactNode } from 'react'

interface TooltipProps {
    content: string
    children: ReactNode
    className?: string
}

export function Tooltip({ content, children, className = '' }: TooltipProps) {
    return (
        <span className={['relative group inline-flex', className].join(' ')}>
            {children}
            <span
                role="tooltip"
                className={[
                    'absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2',
                    'bg-[var(--color-bg-secondary)] border border-[var(--color-border-secondary)]',
                    'shadow-[var(--shadow-sm)] rounded-[8px] p-[var(--spacing-m)]',
                    'text-[var(--color-text-primary)] text-[15px] leading-[22px] whitespace-nowrap max-w-[312px]',
                    'opacity-0 pointer-events-none group-hover:opacity-100 group-focus-within:opacity-100',
                    'transition-opacity duration-150',
                ].join(' ')}
            >
                {content}
            </span>
        </span>
    )
}

/** Standalone tooltip bubble — for Storybook previews */
export function TooltipBubble({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <div
            className={[
                'inline-block bg-[var(--color-bg-secondary)] border border-[var(--color-border-secondary)]',
                'shadow-[var(--shadow-sm)] rounded-[8px] p-[var(--spacing-m)]',
                'text-[var(--color-text-primary)] text-[15px] leading-[22px] max-w-[312px]',
                className,
            ].join(' ')}
        >
            {children}
        </div>
    )
}
