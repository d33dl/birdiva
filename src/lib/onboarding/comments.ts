/**
 * Review comments left on blocks of the full GTM report. They are instructions
 * for the next regeneration — the report content itself is never edited.
 */

export interface ReportComment {
    id: string
    /** Section the comment is pinned to. */
    sectionKey: string
    /** Horizontal pin position as a fraction of the block width (0–1). */
    x: number
    /**
     * Vertical pin position as a fraction of the block height (0–1). A fraction,
     * not px, so the pin follows its content when the block reflows on resize.
     */
    y: number
    body: string
    createdAt: number
}

export interface CommentAnchor {
    sectionKey: string
    x: number
    y: number
}

/** Pins sit at least this far inside the block edges so they stay clickable. */
const EDGE_PX = 14

/** Turns a click inside a block into a stable, size-independent anchor. */
export function anchorFromPoint(
    sectionKey: string,
    point: { clientX: number; clientY: number },
    rect: { left: number; top: number; width: number; height: number }
): CommentAnchor {
    const fraction = (offset: number, size: number) => {
        if (size <= 0) return 0.5
        const min = Math.min(0.5, EDGE_PX / size)
        return Math.min(1 - min, Math.max(min, offset / size))
    }
    return {
        sectionKey,
        x: fraction(point.clientX - rect.left, rect.width),
        y: fraction(point.clientY - rect.top, rect.height),
    }
}

/**
 * Where a keyboard-placed pin goes: near the top of the block, stepping right
 * and down for each pin already there so they never stack on one spot.
 */
export function keyboardAnchor(
    sectionKey: string,
    existing: number,
    rect: { width: number; height: number }
): CommentAnchor {
    const height = Math.max(rect.height, 1)
    const width = Math.max(rect.width, 1)
    const col = existing % 4
    const row = Math.floor(existing / 4)
    return {
        sectionKey,
        x: Math.min(0.92, 0.45 + (col * 44) / width),
        y: Math.min(0.95, (18 + row * 40) / height),
    }
}

/** Renders a stored y as CSS. Values above 1 are legacy px positions. */
export function pinTop(y: number): string {
    return y > 1 ? `${y}px` : `clamp(${EDGE_PX}px, ${y * 100}%, calc(100% - ${EDGE_PX}px))`
}

/** Comments numbered in the order they were left, as their pins are labelled. */
export function numberComments(comments: ReportComment[]): Map<string, number> {
    return new Map(
        [...comments]
            .sort((a, b) => a.createdAt - b.createdAt)
            .map((c, i) => [c.id, i + 1] as const)
    )
}

/** Comments grouped by section, in report order, for the review tray. */
export function groupBySection<T extends { key: string }>(
    comments: ReportComment[],
    sections: T[]
): { section: T; comments: ReportComment[] }[] {
    return sections
        .map((section) => ({
            section,
            comments: comments
                .filter((c) => c.sectionKey === section.key)
                .sort((a, b) => a.createdAt - b.createdAt),
        }))
        .filter((group) => group.comments.length > 0)
}

/** "3 comments on 2 blocks" */
export function summariseComments(comments: ReportComment[]): string {
    const blocks = new Set(comments.map((c) => c.sectionKey)).size
    const noun = comments.length === 1 ? 'comment' : 'comments'
    const blockNoun = blocks === 1 ? 'block' : 'blocks'
    return `${comments.length} ${noun} on ${blocks} ${blockNoun}`
}

export function newCommentId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
    return `c-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`
}
