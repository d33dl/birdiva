'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Chip } from './Chip'
import { Icon } from './Icon'

export interface TagOption {
    value: string
    label: string
    /** Rendered before the label in both the list and the chip, e.g. a flag. */
    leading?: ReactNode
}

export interface TagSelectProps {
    options: TagOption[]
    /** Currently selected option values. */
    value: string[]
    onChange: (value: string[]) => void
    placeholder?: string
    /** Shown in place of the chip row when nothing is selected. */
    emptyLabel?: string
    disabled?: boolean
    /** Accessible name for the search field. */
    label?: string
}

const MAX_VISIBLE = 50

/**
 * Searchable tag picker: selected values sit above as removable chips, and a
 * filtered list below adds more. Used for industries, departments and countries.
 */
export function TagSelect({
    options,
    value,
    onChange,
    placeholder = 'Add…',
    emptyLabel = 'Nothing selected.',
    disabled = false,
    label,
}: TagSelectProps) {
    const [query, setQuery] = useState('')
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState(0)
    const rootRef = useRef<HTMLDivElement>(null)
    const listId = useId()

    useEffect(() => {
        if (!open) return
        function onPointerDown(event: MouseEvent) {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
        }
        document.addEventListener('mousedown', onPointerDown)
        return () => document.removeEventListener('mousedown', onPointerDown)
    }, [open])

    const available = options.filter((o) => !value.includes(o.value))
    const matches = available.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()))
    const visible = matches.slice(0, MAX_VISIBLE)

    function add(option: TagOption) {
        onChange([...value, option.value])
        setQuery('')
        setActive(0)
    }

    function onKeyDown(event: React.KeyboardEvent) {
        if (event.key === 'Escape') {
            setOpen(false)
            return
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
            setActive((i) => {
                const next = event.key === 'ArrowDown' ? i + 1 : i - 1
                return Math.max(0, Math.min(visible.length - 1, next))
            })
            return
        }
        if (event.key === 'Enter' && open && visible[active]) {
            event.preventDefault()
            add(visible[active])
        }
    }

    const byValue = (v: string) => options.find((o) => o.value === v)

    return (
        <div className="ui-tagselect" ref={rootRef}>
            <div className="ui-tagselect-chips">
                {value.length === 0 && <span className="ui-tagselect-empty">{emptyLabel}</span>}
                {value.map((v) => {
                    const option = byValue(v)
                    return (
                        <Chip
                            key={v}
                            leading={option?.leading}
                            onRemove={disabled ? undefined : () => onChange(value.filter((x) => x !== v))}
                            removeLabel={`Remove ${option?.label ?? v}`}
                        >
                            {option?.label ?? v}
                        </Chip>
                    )
                })}
            </div>

            <div className="ui-tagselect-field">
                <span className="ui-tagselect-search" aria-hidden="true">
                    <Icon name="search" size={20} />
                </span>
                <input
                    type="text"
                    className="ui-tagselect-input"
                    role="combobox"
                    aria-expanded={open}
                    aria-controls={listId}
                    aria-autocomplete="list"
                    aria-label={label ?? placeholder}
                    placeholder={placeholder}
                    value={query}
                    disabled={disabled || available.length === 0}
                    onChange={(e) => {
                        setQuery(e.target.value)
                        setOpen(true)
                        setActive(0)
                    }}
                    onFocus={() => setOpen(true)}
                    onKeyDown={onKeyDown}
                />
                <span className="ui-tagselect-caret" aria-hidden="true">
                    <Icon name="expand_more" size={20} />
                </span>
            </div>

            {open && !disabled && (
                <ul className="ui-tagselect-list" id={listId} role="listbox">
                    {visible.length === 0 && (
                        <li className="ui-tagselect-none">No matches for “{query.trim()}”</li>
                    )}
                    {visible.map((option, i) => (
                        <li key={option.value}>
                            <button
                                type="button"
                                role="option"
                                aria-selected={i === active}
                                className="ui-tagselect-option"
                                data-active={i === active}
                                onMouseEnter={() => setActive(i)}
                                onClick={() => add(option)}
                            >
                                {option.leading}
                                <span>{option.label}</span>
                            </button>
                        </li>
                    ))}
                    {matches.length > MAX_VISIBLE && (
                        <li className="ui-tagselect-none">
                            {matches.length - MAX_VISIBLE} more — keep typing to narrow it down
                        </li>
                    )}
                </ul>
            )}
        </div>
    )
}
