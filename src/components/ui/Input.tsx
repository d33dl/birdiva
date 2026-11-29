import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

export type InputSize = 'lg' | 'md'
export type InputState = 'default' | 'error' | 'success' | 'disabled'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    inputSize?: InputSize
    state?: InputState
    label?: string
    hint?: string
    leadingIcon?: ReactNode
    trailingIcon?: ReactNode
}

const sizeClasses: Record<InputSize, string> = {
    lg: 'h-[52px] px-[var(--spacing-l)]',
    md: 'h-[44px] px-[var(--spacing-m)]',
}

const stateClasses: Record<InputState, string> = {
    default:
        'border-[var(--color-border-primary)] focus:border-[var(--color-border-focus)] focus:ring-2 focus:ring-[var(--color-border-focus)]/20',
    error:
        'border-[var(--color-icon-error)] focus:border-[var(--color-icon-error)] focus:ring-2 focus:ring-[var(--color-icon-error)]/20',
    success:
        'border-[var(--color-border-success)] focus:border-[var(--color-border-success)] focus:ring-2 focus:ring-[var(--color-border-success)]/20',
    disabled:
        'border-[var(--color-border-secondary)] bg-[var(--color-bg-primary)] cursor-not-allowed opacity-60',
}

const hintColorClasses: Record<InputState, string> = {
    default: 'text-[var(--color-text-placeholder)]',
    error: 'text-[var(--color-icon-error)]',
    success: 'text-[var(--color-icon-success)]',
    disabled: 'text-[var(--color-text-placeholder)]',
}

export function Input({
    inputSize = 'lg',
    state = 'default',
    label,
    hint,
    leadingIcon,
    trailingIcon,
    className = '',
    ...props
}: InputProps) {
    // Ties the visible label and hint to the field for assistive tech.
    const autoId = useId()
    const id = props.id ?? autoId
    const hintId = hint ? `${id}-hint` : undefined
    const describedBy = [props['aria-describedby'], hintId].filter(Boolean).join(' ') || undefined

    return (
        <div className="flex flex-col gap-[var(--spacing-xs)]">
            {label && (
                <label
                    htmlFor={id}
                    className="text-[var(--color-text-primary)]"
                    style={{ fontSize: 'var(--text-body-selected-size)', fontWeight: 'var(--text-body-selected-weight)', lineHeight: 'var(--text-body-selected-lh)' }}
                >
                    {label}
                </label>
            )}
            <div className="relative flex items-center">
                {leadingIcon && (
                    <span className="absolute left-[var(--spacing-l)] text-[var(--color-icon-primary)]">
                        {leadingIcon}
                    </span>
                )}
                <input
                    {...props}
                    id={id}
                    aria-describedby={describedBy}
                    aria-invalid={state === 'error' ? true : props['aria-invalid']}
                    disabled={state === 'disabled' || props.disabled}
                    className={[
                        'w-full rounded-lg border bg-[var(--color-bg-secondary)] outline-none transition-all',
                        'text-[var(--color-text-primary)] placeholder:text-[var(--color-text-placeholder)]',
                        sizeClasses[inputSize],
                        stateClasses[state],
                        leadingIcon ? 'pl-[44px]' : '',
                        trailingIcon ? 'pr-[44px]' : '',
                        className,
                    ].join(' ')}
                    style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)' }}
                />
                {trailingIcon && (
                    <span className="absolute right-[var(--spacing-l)] text-[var(--color-icon-primary)]">
                        {trailingIcon}
                    </span>
                )}
            </div>
            {hint && (
                <p
                    id={hintId}
                    className={hintColorClasses[state]}
                    style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)' }}
                >
                    {hint}
                </p>
            )}
        </div>
    )
}
