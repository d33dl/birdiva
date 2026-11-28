'use client'

import { useState, type ReactNode } from 'react'
import { CommentComposer } from './CommentComposer'
import { Icon } from './Icon'

export interface CommentCardProps {
    number: number
    body: string
    /** Small line above the body, e.g. the block the comment is on. */
    context?: ReactNode
    /** e.g. "2 min ago". */
    meta?: string
    onEdit?: (body: string) => void
    onDelete?: () => void
    /** Scroll to the comment's pin. */
    onJump?: () => void
    /**
     * Reports whether an in-progress edit differs from the saved text, so a
     * parent can avoid closing the card and losing it.
     */
    onDirtyChange?: (dirty: boolean) => void
}

/** A single comment with inline edit and delete. */
export function CommentCard({
    number,
    body,
    context,
    meta,
    onEdit,
    onDelete,
    onJump,
    onDirtyChange,
}: CommentCardProps) {
    const [editing, setEditing] = useState(false)

    function stopEditing() {
        setEditing(false)
        onDirtyChange?.(false)
    }

    if (editing && onEdit) {
        return (
            <div className="ui-comment-card" data-editing="true">
                <CommentComposer
                    initialValue={body}
                    submitLabel="Save"
                    onValueChange={(value) => onDirtyChange?.(value.trim() !== body.trim())}
                    onSubmit={(next) => {
                        onEdit(next)
                        stopEditing()
                    }}
                    onCancel={stopEditing}
                />
            </div>
        )
    }

    return (
        <div className="ui-comment-card">
            <span className="ui-comment-card-number" aria-hidden="true">
                {number}
            </span>
            <div className="ui-comment-card-main">
                {(context || meta) && (
                    <div className="ui-comment-card-context">
                        {context}
                        {context && meta && <span aria-hidden="true">·</span>}
                        {meta && <span>{meta}</span>}
                    </div>
                )}
                <p className="ui-comment-card-body">{body}</p>
            </div>
            <div className="ui-comment-card-actions">
                {onJump && (
                    <button type="button" className="ui-comment-card-action" onClick={onJump} aria-label={`Go to comment ${number}`} title="Go to comment">
                        <Icon name="my_location" size={16} />
                    </button>
                )}
                {onEdit && (
                    <button type="button" className="ui-comment-card-action" onClick={() => setEditing(true)} aria-label={`Edit comment ${number}`} title="Edit">
                        <Icon name="edit" size={16} />
                    </button>
                )}
                {onDelete && (
                    <button type="button" className="ui-comment-card-action" onClick={onDelete} aria-label={`Delete comment ${number}`} title="Delete">
                        <Icon name="delete" size={16} />
                    </button>
                )}
            </div>
        </div>
    )
}
