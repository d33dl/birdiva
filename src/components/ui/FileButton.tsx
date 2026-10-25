'use client'

import { useRef, type ChangeEvent, type ReactNode } from 'react'
import { Icon } from './Icon'

export interface FileButtonProps {
    /** `accept` attribute for the underlying file input. */
    accept?: string
    multiple?: boolean
    disabled?: boolean
    /** Material symbol shown when no children are given. */
    icon?: string
    /** Accessible name — required, since the icon-only form has no text. */
    label: string
    /** Visually marks the control as holding a file. */
    active?: boolean
    onFiles: (files: File[]) => void
    children?: ReactNode
}

/**
 * Opens a file picker from a button. Pairs the control with its hidden input so
 * features never hand-roll one.
 */
export function FileButton({
    accept,
    multiple = false,
    disabled = false,
    icon = 'attach_file',
    label,
    active = false,
    onFiles,
    children,
}: FileButtonProps) {
    const inputRef = useRef<HTMLInputElement>(null)

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const files = Array.from(event.target.files ?? [])
        if (files.length > 0) onFiles(files)
        // Allow re-picking the same file after it is removed.
        event.target.value = ''
    }

    return (
        <>
            <button
                type="button"
                className="ui-filebutton"
                data-active={active}
                disabled={disabled}
                onClick={() => inputRef.current?.click()}
                aria-label={label}
                title={label}
            >
                {children ?? <Icon name={icon} size={20} />}
            </button>
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                multiple={multiple}
                onChange={handleChange}
                className="sr-only"
                tabIndex={-1}
                disabled={disabled}
            />
        </>
    )
}
