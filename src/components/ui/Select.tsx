import { useState, useRef, useEffect, useId, type ReactNode } from 'react'
import { Icon } from './Icon'

export interface SelectOption {
    value: string
    label: string
    disabled?: boolean
}

interface SelectProps {
    options: SelectOption[]
    value?: string
    placeholder?: string
    size?: 'md' | 'lg'
    disabled?: boolean
    onChange?: (value: string) => void
    className?: string
    /** Id of the visible label naming this select; read together with the current value. */
    labelId?: string
}

const sizeClasses = {
    md: 'px-[var(--spacing-l)] py-[var(--spacing-m)] text-[15px] leading-[22px] rounded-[8px]',
    lg: 'px-[var(--spacing-l)] py-[var(--spacing-l)] text-[15px] leading-[22px] rounded-[8px]',
}

export function Select({
    options,
    value,
    placeholder = 'Select…',
    size = 'md',
    disabled = false,
    onChange,
    className = '',
    labelId,
}: SelectProps) {
    const [open, setOpen] = useState(false)
    const triggerId = useId()
    const ref = useRef<HTMLDivElement>(null)

    const selected = options.find(o => o.value === value)

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div ref={ref} className={['relative inline-block', className].join(' ')}>
            {/* Trigger */}
            <button
                type="button"
                id={triggerId}
                disabled={disabled}
                onClick={() => setOpen(o => !o)}
                aria-labelledby={labelId ? `${labelId} ${triggerId}` : undefined}
                aria-expanded={open}
                aria-haspopup="listbox"
                className={[
                    'flex items-center justify-between gap-[var(--spacing-s)] w-full min-w-[160px]',
                    'bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]',
                    'border border-[var(--color-border-primary)] transition-colors',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-border-focus)]',
                    open ? 'border-[var(--color-border-focus)]' : 'hover:border-[var(--color-border-focus)]',
                    disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
                    sizeClasses[size],
                ].join(' ')}
            >
                <span className={selected ? '' : 'text-[var(--color-text-placeholder)]'}>
                    {selected ? selected.label : placeholder}
                </span>
                <Icon
                    name={open ? 'expand_less' : 'expand_more'}
                    size={20}
                    className="text-[var(--color-icon-primary)] shrink-0"
                />
            </button>

            {/* Dropdown */}
            {open && (
                <ul
                    role="listbox"
                    className={[
                        'absolute z-50 top-full left-0 right-0 mt-1',
                        'bg-[var(--color-bg-secondary)] border border-[var(--color-border-secondary)]',
                        'rounded-[8px] shadow-[var(--shadow-sm)] p-[var(--spacing-xs)] overflow-auto max-h-60',
                    ].join(' ')}
                >
                    {options.map(option => (
                        <ListItem
                            key={option.value}
                            label={option.label}
                            selected={option.value === value}
                            disabled={option.disabled}
                            onClick={() => {
                                if (!option.disabled) {
                                    onChange?.(option.value)
                                    setOpen(false)
                                }
                            }}
                        />
                    ))}
                </ul>
            )}
        </div>
    )
}

interface ListItemProps {
    label: ReactNode
    selected?: boolean
    disabled?: boolean
    onClick?: () => void
    className?: string
}

export function ListItem({ label, selected = false, disabled = false, onClick, className = '' }: ListItemProps) {
    return (
        <li
            role="option"
            aria-selected={selected}
            aria-disabled={disabled}
            onClick={disabled ? undefined : onClick}
            className={[
                'flex items-center gap-[var(--spacing-s)] px-[var(--spacing-s)] py-[var(--spacing-s)]',
                'rounded-[4px] text-[15px] leading-[22px] transition-colors cursor-pointer select-none',
                selected
                    ? 'bg-[var(--color-bg-primary)] text-[var(--color-brand)] font-medium'
                    : 'text-[var(--color-text-primary)]',
                disabled
                    ? 'opacity-50 cursor-not-allowed'
                    : !selected ? 'hover:bg-[var(--color-bg-primary)]' : '',
                className,
            ].join(' ')}
        >
            {selected && <Icon name="check" size={16} className="text-[var(--color-brand)] shrink-0" />}
            {!selected && <span className="w-4 shrink-0" />}
            {label}
        </li>
    )
}
