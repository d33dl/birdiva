export interface CommentPinProps {
    /** Shown inside the pin. Omit for a draft pin, which shows "+". */
    number?: number
    /** The pin's bubble is open. */
    active?: boolean
    label: string
    /** Omit for a non-interactive marker, such as the pin of an unsaved draft. */
    onClick?: () => void
    /** Id of the bubble this pin opens, for aria-controls. */
    controls?: string
}

/**
 * Numbered marker for a comment pinned to a point on the page. The pointed
 * corner sits on the anchor, as in Claude Design and Figma.
 */
export function CommentPin({ number, active = false, label, onClick, controls }: CommentPinProps) {
    const content = <span>{number ?? '+'}</span>

    if (!onClick) {
        return (
            <span className="ui-comment-pin" data-active={active} data-draft={number === undefined} aria-hidden="true">
                {content}
            </span>
        )
    }

    return (
        <button
            type="button"
            className="ui-comment-pin"
            data-active={active}
            data-draft={number === undefined}
            aria-label={label}
            aria-expanded={active}
            aria-haspopup="dialog"
            aria-controls={active ? controls : undefined}
            onClick={(event) => {
                // A pin sits on top of a clickable comment surface — don't drop a new pin.
                event.stopPropagation()
                onClick()
            }}
        >
            {content}
        </button>
    )
}
