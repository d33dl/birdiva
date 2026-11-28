'use client'

import { useState, type KeyboardEvent } from 'react'
import { Button } from './Button'
import { Textarea } from './Textarea'

export interface CommentComposerProps {
    initialValue?: string
    placeholder?: string
    submitLabel?: string
    maxLength?: number
    onSubmit: (body: string) => void
    onCancel: () => void
    /** Reports the draft as it changes, so a parent can avoid discarding it. */
    onValueChange?: (value: string) => void
}

/**
 * Write or edit a comment. ⌘/Ctrl+Enter submits, Escape cancels.
 */
export function CommentComposer({
    initialValue = '',
    placeholder = 'What should change in this block?',
    submitLabel = 'Comment',
    maxLength = 600,
    onSubmit,
    onCancel,
    onValueChange,
}: CommentComposerProps) {
    const [value, setValue] = useState(initialValue)
    const canSubmit = value.trim().length > 0

    function submit() {
        if (canSubmit) onSubmit(value.trim())
    }

    function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
            event.preventDefault()
            submit()
        }
        if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            onCancel()
        }
    }

    return (
        <div className="ui-comment-composer">
            <Textarea
                aria-label="Comment"
                value={value}
                placeholder={placeholder}
                maxLength={maxLength}
                rows={3}
                autoFocus
                onChange={(e) => {
                    setValue(e.target.value)
                    onValueChange?.(e.target.value)
                }}
                onKeyDown={onKeyDown}
            />
            <div className="ui-comment-composer-actions">
                <span className="ui-comment-composer-hint">⌘↵ to save</span>
                <Button variant="ghost" size="sm" onClick={onCancel}>
                    Cancel
                </Button>
                <Button variant="primary" size="sm" disabled={!canSubmit} onClick={submit}>
                    {submitLabel}
                </Button>
            </div>
        </div>
    )
}
