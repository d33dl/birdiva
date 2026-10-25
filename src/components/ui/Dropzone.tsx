'use client'

import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { Icon } from './Icon'

export interface DropzoneProps {
    /** `accept` attribute for the underlying file input. */
    accept?: string
    title?: React.ReactNode
    hint?: string
    icon?: string
    disabled?: boolean
    /** Accept more than one file per drop or pick. */
    multiple?: boolean
    /** Called with a single file. Use `onFiles` when `multiple` is set. */
    onFile?: (file: File) => void
    /** Called with every file in the drop, in order. */
    onFiles?: (files: File[]) => void
}

/** Drag-and-drop file target that also opens a file picker on click or Enter/Space. */
export function Dropzone({
    accept,
    title = 'Drag & drop a file, or browse',
    hint,
    icon = 'upload_file',
    disabled = false,
    multiple = false,
    onFile,
    onFiles,
}: DropzoneProps) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [dragging, setDragging] = useState(false)

    function open() {
        if (!disabled) inputRef.current?.click()
    }

    function emit(list: FileList | null) {
        const files = Array.from(list ?? [])
        if (files.length === 0) return
        if (onFiles) onFiles(files)
        else if (onFile) onFile(files[0])
    }

    function handleDrop(event: DragEvent<HTMLDivElement>) {
        event.preventDefault()
        setDragging(false)
        if (disabled) return
        emit(event.dataTransfer.files)
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        emit(event.target.files)
        // Allow re-picking the same file after it is removed.
        event.target.value = ''
    }

    return (
        <div
            className="ui-dropzone"
            data-dragging={dragging}
            data-disabled={disabled}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-disabled={disabled}
            onClick={open}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    open()
                }
            }}
            onDragOver={(e) => {
                e.preventDefault()
                if (!disabled) setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
        >
            <Icon name={icon} size={28} />
            <span className="ui-dropzone-title">{title}</span>
            {hint && <span className="ui-dropzone-hint">{hint}</span>}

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
        </div>
    )
}
