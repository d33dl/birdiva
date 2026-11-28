'use client'

import { Button } from '@/components/ui/Button'
import { CommentCard } from '@/components/ui/CommentCard'
import { Icon } from '@/components/ui/Icon'
import { Note } from '@/components/ui/Note'
import { ReviewTray } from '@/components/ui/ReviewTray'
import {
    groupBySection,
    summariseComments,
    type ReportComment,
} from '@/lib/onboarding/comments'
import type { CommentMode } from './ReportCommentLayer'

export interface ReportReviewTrayProps {
    mode: CommentMode
    onToggleMode: () => void
    comments: ReportComment[]
    numbers: Map<string, number>
    sections: { key: string; title: string }[]
    /** Target settings or source material changed since the last run. */
    inputsChanged: boolean
    /** A regeneration is running in place. */
    regenerating: boolean
    /** A comment is being written or edited and hasn't been saved. */
    hasUnsaved: boolean
    expanded: boolean
    onToggle: () => void
    onJump: (id: string) => void
    onUpdate: (id: string, body: string) => void
    onDelete: (id: string) => void
    /** An edit typed in the tray list differs from the saved text. */
    onEditDirtyChange: (dirty: boolean) => void
    onClearAll: () => void
    onRegenerate: () => void
    onOpenSettings: () => void
    relativeTime: (at: number) => string
}

/**
 * Everything waiting for the next regeneration — review comments plus any
 * target-settings edits — with one button to apply it all.
 */
export function ReportReviewTray({
    mode,
    onToggleMode,
    comments,
    numbers,
    sections,
    inputsChanged,
    regenerating,
    hasUnsaved,
    expanded,
    onToggle,
    onJump,
    onUpdate,
    onDelete,
    onEditDirtyChange,
    onClearAll,
    onRegenerate,
    onOpenSettings,
    relativeTime,
}: ReportReviewTrayProps) {
    const groups = groupBySection(comments, sections)
    const commenting = mode === 'commenting'
    const pending = comments.length > 0 || inputsChanged
    const parts = [
        comments.length > 0 ? summariseComments(comments) : null,
        inputsChanged ? 'settings changed' : null,
    ].filter(Boolean)

    // The summary line doubles as the instruction; while commenting it keeps the
    // running count visible so you can see comments add up.
    const summary = regenerating
        ? 'Regenerating your report…'
        : hasUnsaved
          ? 'Save or cancel your open comment first'
          : commenting
            ? comments.length > 0
                ? `${summariseComments(comments)} · click to add more`
                : 'Click a block to comment · Esc to finish'
            : pending
              ? parts.join(' · ')
              : 'Comment on any block, then regenerate'

    return (
        <ReviewTray
            summary={summary}
            expanded={expanded}
            onToggle={() => {
                if (!hasUnsaved) onToggle()
            }}
            expandable={!commenting && !regenerating && pending}
            leading={
                <Button
                    variant={commenting ? 'primary' : 'secondary'}
                    size="sm"
                    aria-pressed={commenting}
                    disabled={regenerating || hasUnsaved}
                    onClick={onToggleMode}
                >
                    <Icon name={commenting ? 'done' : 'add_comment'} size={16} />
                    {commenting ? 'Done' : 'Comment'}
                </Button>
            }
            actions={
                <Button
                    variant="primary"
                    size="sm"
                    loading={regenerating}
                    disabled={!pending || hasUnsaved || regenerating}
                    title={
                        hasUnsaved
                            ? 'Save or cancel your open comment first'
                            : pending
                              ? 'Apply everything listed here'
                              : 'Leave a comment to regenerate'
                    }
                    onClick={onRegenerate}
                >
                    {/* The loading state brings its own spinner. */}
                    {!regenerating && <Icon name="auto_mode" size={16} />}
                    {regenerating ? 'Regenerating' : 'Regenerate'}
                </Button>
            }
        >
            {groups.map(({ section, comments: sectionComments }) => (
                <div key={section.key}>
                    <p className="report-comment-group-title">{section.title}</p>
                    {sectionComments.map((comment) => {
                        const number = numbers.get(comment.id) ?? 0
                        return (
                            <CommentCard
                                key={comment.id}
                                number={number}
                                body={comment.body}
                                meta={relativeTime(comment.createdAt)}
                                onJump={() => onJump(comment.id)}
                                onEdit={(body) => onUpdate(comment.id, body)}
                                onDelete={() => onDelete(comment.id)}
                                onDirtyChange={onEditDirtyChange}
                            />
                        )
                    })}
                </div>
            ))}

            {inputsChanged && (
                <div className="report-review-pending">
                    <Note tone="info" icon="tune">
                        Your target settings changed since this version — they&apos;ll be applied
                        too.{' '}
                        <Button variant="ghost" size="sm" onClick={onOpenSettings}>
                            Review settings
                        </Button>
                    </Note>
                </div>
            )}

            {comments.length > 0 && (
                <div className="report-review-pending">
                    <Button variant="ghost" size="sm" onClick={onClearAll} disabled={hasUnsaved}>
                        Clear all comments
                    </Button>
                </div>
            )}
        </ReviewTray>
    )
}
