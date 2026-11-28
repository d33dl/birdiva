'use client'

import {
    useEffect,
    useLayoutEffect,
    useRef,
    type KeyboardEvent,
    type MouseEvent,
    type ReactNode,
} from 'react'
import { Card } from '@/components/ui/Card'
import { CommentCard } from '@/components/ui/CommentCard'
import { CommentComposer } from '@/components/ui/CommentComposer'
import { CommentPin } from '@/components/ui/CommentPin'
import {
    anchorFromPoint,
    keyboardAnchor,
    pinTop,
    type CommentAnchor,
    type ReportComment,
} from '@/lib/onboarding/comments'

export type CommentMode = 'viewing' | 'commenting'

export type OpenComment =
    | { kind: 'draft'; anchor: CommentAnchor }
    | { kind: 'comment'; id: string }
    | null

export interface ReportCommentLayerProps {
    sectionKey: string
    sectionTitle: string
    mode: CommentMode
    /** Comments pinned to this block. */
    comments: ReportComment[]
    numbers: Map<string, number>
    open: OpenComment
    onPlace: (anchor: CommentAnchor) => void
    onOpen: (id: string) => void
    /** Explicit discard, e.g. the composer's Cancel. */
    onClose: () => void
    /** Clicking an open comment's own pin — refused while it has unsaved edits. */
    onPinClose: () => void
    onCreate: (anchor: CommentAnchor, body: string) => void
    onUpdate: (id: string, body: string) => void
    onDelete: (id: string) => void
    onDraftChange: (value: string) => void
    onEditDirtyChange: (dirty: boolean) => void
    relativeTime: (at: number) => string
}

/** Gap between the pin and its bubble, and the margin kept from any edge. */
const GAP = 6
const MARGIN = 8

/**
 * A bubble beside its pin. It measures itself on open and picks the side that
 * fits — right or left, below or above — keeping clear of the sticky nav at the
 * top and the review tray at the bottom.
 */
function CommentBubble({
    label,
    id,
    autoFocus,
    children,
}: {
    label: string
    id?: string
    autoFocus: boolean
    children: ReactNode
}) {
    const ref = useRef<HTMLDivElement>(null)

    // Placement is measured and written straight onto the element before paint;
    // React never renders these attributes, so it never fights the measurement.
    useLayoutEffect(() => {
        const bubble = ref.current
        const anchor = bubble?.parentElement
        if (!bubble || !anchor) return

        const pin = anchor.getBoundingClientRect()
        const area = (document.querySelector('main') ?? document.body).getBoundingClientRect()
        const nav = document.querySelector('.ui-sticky-nav[data-visible="true"]')?.getBoundingClientRect()
        const tray = document.querySelector('.ui-review-tray')?.getBoundingClientRect()
        const width = bubble.offsetWidth
        const height = bubble.offsetHeight

        const roomRight = area.right - MARGIN - (pin.right + GAP)
        const roomLeft = pin.left - GAP - (area.left + MARGIN)
        const side =
            roomRight >= width ? 'right' : roomLeft >= width ? 'left' : roomRight >= roomLeft ? 'right' : 'left'

        const top = Math.max(area.top, nav ? nav.bottom : area.top) + MARGIN
        const bottom = Math.min(area.bottom, tray ? tray.top : area.bottom) - MARGIN
        const fitsDown = pin.top - 10 + height <= bottom
        const fitsUp = pin.bottom + 10 - height >= top
        const vside = fitsDown || !fitsUp ? 'down' : 'up'

        bubble.dataset.side = side
        bubble.dataset.vside = vside
    }, [])

    useEffect(() => {
        if (autoFocus) ref.current?.focus()
    }, [autoFocus])

    return (
        <Card
            ref={ref}
            id={id}
            padding="sm"
            className="report-comment-bubble"
            role="dialog"
            aria-label={label}
            tabIndex={-1}
            onClick={(e: MouseEvent) => e.stopPropagation()}
        >
            {children}
        </Card>
    )
}

/**
 * Overlay for one report block. In comment mode a click surface covers the block
 * and drops a pin where you click; pins and bubbles sit beside it, never inside
 * it, so no control is nested in another.
 */
export function ReportCommentLayer({
    sectionKey,
    sectionTitle,
    mode,
    comments,
    numbers,
    open,
    onPlace,
    onOpen,
    onClose,
    onPinClose,
    onCreate,
    onUpdate,
    onDelete,
    onDraftChange,
    onEditDirtyChange,
    relativeTime,
}: ReportCommentLayerProps) {
    const draft = open?.kind === 'draft' && open.anchor.sectionKey === sectionKey ? open.anchor : null
    const openId = open?.kind === 'comment' ? open.id : null
    const hasOpenBubble = Boolean(draft) || comments.some((c) => c.id === openId)
    const commenting = mode === 'commenting'

    function place(event: MouseEvent<HTMLDivElement>) {
        onPlace(anchorFromPoint(sectionKey, event, event.currentTarget.getBoundingClientRect()))
    }

    function placeFromKeyboard(event: KeyboardEvent<HTMLDivElement>) {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        // No pointer position — step each new pin along so they never stack.
        onPlace(keyboardAnchor(sectionKey, comments.length, event.currentTarget.getBoundingClientRect()))
    }

    return (
        <div className="report-comment-layer" data-mode={mode} data-open={hasOpenBubble}>
            {commenting && (
                <div
                    className="report-comment-hit"
                    role="button"
                    tabIndex={0}
                    aria-label={`Add a comment to ${sectionTitle}`}
                    data-section={sectionKey}
                    onClick={place}
                    onKeyDown={placeFromKeyboard}
                />
            )}

            {comments.map((comment) => {
                const number = numbers.get(comment.id) ?? 0
                const isOpen = openId === comment.id
                const bubbleId = `comment-bubble-${comment.id}`
                return (
                    <div
                        key={comment.id}
                        id={`comment-pin-${comment.id}`}
                        className="report-comment-anchor"
                        style={{ left: `${comment.x * 100}%`, top: pinTop(comment.y) }}
                    >
                        <CommentPin
                            number={number}
                            active={isOpen}
                            label={`Comment ${number} on ${sectionTitle}`}
                            controls={bubbleId}
                            onClick={() => (isOpen ? onPinClose() : onOpen(comment.id))}
                        />
                        {isOpen && (
                            <CommentBubble id={bubbleId} label={`Comment ${number}`} autoFocus>
                                <CommentCard
                                    number={number}
                                    body={comment.body}
                                    context={sectionTitle}
                                    meta={relativeTime(comment.createdAt)}
                                    onEdit={(body) => onUpdate(comment.id, body)}
                                    onDelete={() => onDelete(comment.id)}
                                    onDirtyChange={onEditDirtyChange}
                                />
                            </CommentBubble>
                        )}
                    </div>
                )
            })}

            {draft && (
                <div className="report-comment-anchor" style={{ left: `${draft.x * 100}%`, top: pinTop(draft.y) }}>
                    <CommentPin label={`New comment on ${sectionTitle}`} active />
                    {/* The composer focuses its own textarea. */}
                    <CommentBubble label={`New comment on ${sectionTitle}`} autoFocus={false}>
                        <CommentComposer
                            onValueChange={onDraftChange}
                            onSubmit={(body) => onCreate(draft, body)}
                            onCancel={onClose}
                        />
                    </CommentBubble>
                </div>
            )}
        </div>
    )
}
