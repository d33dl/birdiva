'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icon'

export interface NavSection {
    key: string
    label: string
}

export interface StickySectionNavProps {
    sections: NavSection[]
    /** Section currently in view. */
    activeKey?: string
    onSelect: (key: string) => void
    /** Rendered at the far left — a company mark, a page title, anything. */
    leading?: ReactNode
    /** Rendered at the far right — page-level actions. */
    actions?: ReactNode
    /** Scrolls the container back to the top. */
    onScrollTop?: () => void
    /**
     * When false the bar is present but transparent and inert, so it can fade in
     * once the page has been scrolled past its header.
     */
    visible?: boolean
}

/**
 * The bar that rides the top of a long page: section pills that jump to a block,
 * plus optional leading content and actions. Shared by the GTM report and the
 * target settings page so both behave identically.
 */
export function StickySectionNav({
    sections,
    activeKey,
    onSelect,
    leading,
    actions,
    onScrollTop,
    visible = true,
}: StickySectionNavProps) {
    return (
        <div className="ui-sticky-nav" data-visible={visible}>
            {leading && <div className="ui-sticky-nav-leading">{leading}</div>}

            {onScrollTop && (
                <button
                    type="button"
                    className="ui-sticky-nav-top"
                    onClick={onScrollTop}
                    aria-label="Back to top"
                >
                    <Icon name="arrow_upward" size={20} />
                </button>
            )}

            <div className="ui-sticky-nav-tabs">
                {sections.map((section) => (
                    <button
                        key={section.key}
                        type="button"
                        className="ui-sticky-nav-tab"
                        data-active={activeKey === section.key}
                        aria-current={activeKey === section.key ? 'true' : undefined}
                        onClick={() => onSelect(section.key)}
                    >
                        {section.label}
                    </button>
                ))}
            </div>

            {actions && <div className="ui-sticky-nav-actions">{actions}</div>}
        </div>
    )
}

/**
 * Tracks which section is in view inside a scrollable container, and provides
 * the refs and scroll helpers the nav needs.
 */
export function useSectionNav(keys: string[], scrollSelector = 'main') {
    const refs = useRef<Record<string, HTMLElement | null>>({})
    const [activeKey, setActiveKey] = useState(keys[0])
    const [scrolled, setScrolled] = useState(false)

    const setSectionRef = useCallback(
        (key: string) => (el: HTMLElement | null) => {
            refs.current[key] = el
        },
        []
    )

    const scrollToSection = useCallback((key: string) => {
        refs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, [])

    const scrollToTop = useCallback(() => {
        document.querySelector(scrollSelector)?.scrollTo({ top: 0, behavior: 'smooth' })
    }, [scrollSelector])

    useEffect(() => {
        const scroller = document.querySelector(scrollSelector)
        if (!scroller) return

        function handleScroll() {
            setScrolled((scroller as HTMLElement).scrollTop > 8)

            let closest: string | undefined
            let closestDistance = Infinity
            for (const [key, el] of Object.entries(refs.current)) {
                if (!el) continue
                const top = el.getBoundingClientRect().top
                const distance = Math.abs(top - 80)
                if (top <= 180 && distance < closestDistance) {
                    closestDistance = distance
                    closest = key
                }
            }
            if (closest) setActiveKey(closest)
        }

        handleScroll()
        scroller.addEventListener('scroll', handleScroll, { passive: true })
        return () => scroller.removeEventListener('scroll', handleScroll)
    }, [scrollSelector])

    return { activeKey, scrolled, setSectionRef, scrollToSection, scrollToTop }
}
