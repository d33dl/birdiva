'use client'

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import NextLink from 'next/link'
import { Icon } from './Icon'

export interface NavMenuProps {
    /** Trigger text shown in the nav bar. */
    label: string
    /** Panel content — usually a row of `NavMenuCard`s. */
    children: ReactNode
    /** Optional strip under the cards (e.g. an "All solutions" link). */
    footer?: ReactNode
    /** Extra classes for the trigger, so it matches its sibling nav links. */
    triggerClassName?: string
    /** Inline style for the trigger (e.g. active colour). */
    triggerStyle?: CSSProperties
    /** Start open — for previews and Storybook. */
    defaultOpen?: boolean
    /** Called whenever the panel opens or closes. */
    onOpenChange?: (open: boolean) => void
}

const CLOSE_DELAY_MS = 140
const EDGE_GAP = 16

/**
 * Nav-bar disclosure with a preview panel (Stripe-style mega menu).
 * Opens on mouse hover or click; Escape, focus leaving, an outside click or
 * following a link inside closes it. The panel stays inside the viewport.
 */
export function NavMenu({ label, children, footer, triggerClassName = '', triggerStyle, defaultOpen = false, onOpenChange }: NavMenuProps) {
    const [open, setOpenState] = useState(defaultOpen)
    const rootRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const panelRef = useRef<HTMLDivElement>(null)
    const closeTimer = useRef<number | null>(null)
    const panelId = useId()

    const setOpen = useCallback((next: boolean) => {
        setOpenState(prev => {
            if (prev !== next) onOpenChange?.(next)
            return next
        })
    }, [onOpenChange])

    const cancelClose = () => {
        if (closeTimer.current !== null) {
            window.clearTimeout(closeTimer.current)
            closeTimer.current = null
        }
    }

    useEffect(() => cancelClose, [])

    // Outside click closes.
    useEffect(() => {
        if (!open) return
        const onDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('pointerdown', onDown)
        return () => document.removeEventListener('pointerdown', onDown)
    }, [open, setOpen])

    // Keep the panel inside the viewport (nav items sit near the right edge).
    useLayoutEffect(() => {
        const panel = panelRef.current
        if (!open || !panel) return
        panel.style.setProperty('--nav-menu-shift', '0px')
        const rect = panel.getBoundingClientRect()
        let shift = 0
        if (rect.right > window.innerWidth - EDGE_GAP) shift = window.innerWidth - EDGE_GAP - rect.right
        if (rect.left + shift < EDGE_GAP) shift = EDGE_GAP - rect.left
        panel.style.setProperty('--nav-menu-shift', `${Math.round(shift)}px`)
    }, [open])

    return (
        <div
            ref={rootRef}
            className="ui-nav-menu"
            onPointerEnter={e => {
                if (e.pointerType !== 'mouse') return
                cancelClose()
                setOpen(true)
            }}
            onPointerLeave={e => {
                if (e.pointerType !== 'mouse') return
                cancelClose()
                closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS)
            }}
            onBlur={e => {
                if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false)
            }}
            onKeyDown={e => {
                if (e.key === 'Escape' && open) {
                    e.stopPropagation()
                    setOpen(false)
                    triggerRef.current?.focus()
                }
            }}
        >
            <button
                ref={triggerRef}
                type="button"
                className={['ui-nav-menu-trigger', triggerClassName].join(' ')}
                style={triggerStyle}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen(!open)}
            >
                {label}
                <Icon name="expand_more" size={18} className="ui-nav-menu-chevron" />
            </button>

            <div
                ref={panelRef}
                id={panelId}
                className="ui-nav-menu-panel"
                data-open={open}
                onClick={e => {
                    if ((e.target as HTMLElement).closest('a')) setOpen(false)
                }}
            >
                <div className="ui-nav-menu-surface">
                    <div className="ui-nav-menu-cards">{children}</div>
                    {footer && <div className="ui-nav-menu-footer">{footer}</div>}
                </div>
            </div>
        </div>
    )
}

export interface NavMenuCardProps {
    href: string
    /** Small mono label above the title, e.g. "For founders". */
    eyebrow: string
    title: string
    description: string
    /** Miniature of the destination's content. */
    preview?: ReactNode
}

/** One destination inside a `NavMenu` panel: copy plus a content preview. */
export function NavMenuCard({ href, eyebrow, title, description, preview }: NavMenuCardProps) {
    return (
        <NextLink href={href} className="ui-nav-menu-card">
            <span className="ui-nav-menu-card-eyebrow">{eyebrow}</span>
            <span className="ui-nav-menu-card-title">
                {title}
                <span aria-hidden="true" className="ui-nav-menu-card-arrow">&rarr;</span>
            </span>
            <span className="ui-nav-menu-card-desc">{description}</span>
            {preview && <span className="ui-nav-menu-card-preview" aria-hidden="true">{preview}</span>}
        </NextLink>
    )
}
