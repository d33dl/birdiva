import { type TextareaHTMLAttributes } from 'react'

export type TextareaState = 'default' | 'error' | 'disabled'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string
    hint?: string
    state?: TextareaState
    /** Shows "n/max" under the field. Requires maxLength. */
    showCount?: boolean
}

const BORDER: Record<TextareaState, string> = {
    default: '#e9e5ff',
    error: 'var(--color-icon-error)',
    disabled: '#e9e5ff',
}

/** Multi-line text input matching Input's visual language. */
export function Textarea({
    label,
    hint,
    state = 'default',
    showCount = false,
    maxLength,
    value,
    className = '',
    id,
    rows = 4,
    ...props
}: TextareaProps) {
    const length = typeof value === 'string' ? value.length : 0

    return (
        <div className="flex flex-col gap-[var(--spacing-xs)]">
            {label && (
                <label
                    htmlFor={id}
                    style={{
                        fontSize: 'var(--text-body-accent-size)',
                        fontWeight: 'var(--text-body-accent-weight)',
                        lineHeight: 'var(--text-body-accent-lh)',
                        color: 'var(--color-text-primary)',
                    }}
                >
                    {label}
                </label>
            )}

            {hint && (
                <span
                    style={{
                        fontSize: 'var(--text-caption-lg-size)',
                        lineHeight: 'var(--text-caption-lg-lh)',
                        color: '#7e7c8b',
                    }}
                >
                    {hint}
                </span>
            )}

            <textarea
                id={id}
                rows={rows}
                value={value}
                maxLength={maxLength}
                disabled={state === 'disabled'}
                className={`ui-textarea ${className}`}
                style={{ borderColor: BORDER[state] }}
                {...props}
            />

            {showCount && maxLength != null && (
                <span
                    style={{
                        fontSize: 12,
                        textAlign: 'right',
                        color: length >= maxLength ? 'var(--color-icon-error)' : '#7e7c8b',
                    }}
                    aria-live="polite"
                >
                    {length >= maxLength
                        ? `Limit reached — ${maxLength} characters`
                        : `${length}/${maxLength}`}
                </span>
            )}
        </div>
    )
}
