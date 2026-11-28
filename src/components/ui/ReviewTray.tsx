'use client'

import { useId, type ReactNode } from 'react'
import { Icon } from './Icon'

export interface ReviewTrayProps {
    /** One-line summary, e.g. "3 comments on 2 blocks" or a hint. */
    summary: ReactNode
    expanded: boolean
    onToggle: () => void
    /** False while there is nothing to list — the summary becomes plain text. */
    expandable?: boolean
    /** Control at the start of the bar, e.g. a mode toggle. */
    leading?: ReactNode
    /** The primary action, e.g. Regenerate. */
    actions?: ReactNode
    /** Shown when expanded. */
    children?: ReactNode
}

/**
 * Small dock at the bottom of a page that gathers pending review items, with a
 * single action to apply them all.
 *
 * The bar comes first in the DOM so Tab moves from the toggle into the list it
 * just revealed; CSS (column-reverse) still shows the list above the bar.
 */
export function ReviewTray({
    summary,
    expanded,
    onToggle,
    expandable = true,
    leading,
    actions,
    children,
}: ReviewTrayProps) {
    const bodyId = useId()
    const open = expandable && expanded

    return (
        <section className="ui-review-tray" data-expanded={open} aria-label="Review">
            <div className="ui-review-tray-bar">
                {leading && <div className="ui-review-tray-leading">{leading}</div>}

                {expandable ? (
                    <button
                        type="button"
                        className="ui-review-tray-toggle"
                        onClick={onToggle}
                        aria-expanded={open}
                        aria-controls={bodyId}
                    >
                        <span className="ui-review-tray-summary">{summary}</span>
                        <Icon name={open ? 'expand_more' : 'expand_less'} size={20} />
                    </button>
                ) : (
                    <p className="ui-review-tray-toggle ui-review-tray-toggle--static">
                        <span className="ui-review-tray-summary">{summary}</span>
                    </p>
                )}

                {actions && <div className="ui-review-tray-actions">{actions}</div>}
            </div>

            {open && (
                <div className="ui-review-tray-body" id={bodyId}>
                    {children}
                </div>
            )}
        </section>
    )
}
