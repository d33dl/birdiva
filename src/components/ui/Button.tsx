import { type ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'inverted' | 'success' | 'ghost'
export type ButtonSize = 'md' | 'sm'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant
    size?: ButtonSize
    loading?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        'bg-[var(--color-btn-primary)] text-[var(--color-text-inverted)] hover:bg-[var(--color-btn-primary-hover)] disabled:bg-[var(--color-btn-disabled)]',
    secondary:
        'bg-[var(--color-btn-secondary)] text-[var(--color-brand)] hover:bg-[var(--color-btn-secondary-hover)] border border-[var(--color-border-primary)] disabled:opacity-50',
    tertiary:
        'bg-[var(--color-btn-tertiary)] text-[var(--color-brand)] hover:bg-[var(--color-btn-tertiary-hover)] disabled:opacity-50',
    inverted:
        'bg-[var(--color-btn-inverted)] text-[var(--color-brand)] hover:bg-[var(--color-btn-inverted-hover)] shadow-[var(--shadow-sm)] disabled:opacity-50',
    success:
        'bg-[var(--color-btn-success)] text-[var(--color-text-inverted)] hover:opacity-90 disabled:opacity-50',
    ghost:
        'bg-transparent text-[var(--color-brand)] underline hover:bg-[var(--color-btn-tertiary)] disabled:opacity-50',
}

const sizeClasses: Record<ButtonSize, string> = {
    md: 'px-[var(--spacing-xxl)] py-[var(--spacing-m)] text-[15px] leading-[20px] font-medium',
    sm: 'px-[var(--spacing-xl)] py-[var(--spacing-s)] text-[14px] leading-[19px] font-medium',
}

export function Button({
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled,
    children,
    className = '',
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            disabled={disabled || loading}
            className={[
                'inline-flex items-center justify-center gap-2 rounded-[6px] transition-colors cursor-pointer',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-border-focus)]',
                'disabled:cursor-not-allowed',
                variantClasses[variant],
                sizeClasses[size],
                className,
            ].join(' ')}
        >
            {loading && (
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            )}
            {children}
        </button>
    )
}
