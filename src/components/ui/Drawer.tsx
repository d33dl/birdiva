'use client'

import { Icon } from '@/components/ui/Icon'

interface DrawerProps {
    open: boolean
    onClose: () => void
    title: string
    children: React.ReactNode
    /** When provided, shows a back arrow before the title */
    onBack?: () => void
}

/**
 * Reusable right-side drawer.
 * Slides in from the right edge of the viewport.
 * Pass children to fill the body.
 *
 * Props:
 *   open     — whether the drawer is visible
 *   onClose  — called when backdrop or close button is clicked
 *   title    — heading in the drawer header
 *   children — body content
 */
export function Drawer({ open, onClose, title, children, onBack }: DrawerProps) {
    return (
        <>
            {/* Backdrop */}
            <div
                onClick={open ? onClose : undefined}
                aria-hidden
                style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(46,42,65,0.08)',
                    zIndex: 40,
                    opacity: open ? 1 : 0,
                    pointerEvents: open ? 'auto' : 'none',
                    transition: 'opacity 200ms ease',
                }}
            />

            {/* Panel */}
            <div
                data-drawer-panel=""
                style={{
                    position: 'fixed',
                    right: 0,
                    top: 0,
                    height: '100vh',
                    width: 464,
                    backgroundColor: '#ffffff',
                    border: '1px solid #e9e5ff',
                    boxShadow: '-8px 0 32px rgba(46,42,65,0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--spacing-xxl)',
                    padding: 'var(--spacing-xxxl) var(--spacing-xxl)',
                    zIndex: 50,
                    overflowY: 'auto',
                    fontFamily: '"Google Sans Flex", sans-serif',
                    transform: open ? 'translateX(0px)' : 'translateX(100%)',
                    transition: 'transform 200ms ease',
                }}
            >
                {/* Header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexShrink: 0,
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {onBack && (
                            <button
                                type="button"
                                onClick={onBack}
                                aria-label="Go back"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#2e2a41', display: 'inline-flex' }}
                            >
                                <Icon name="arrow_back" size={20} />
                            </button>
                        )}
                        <h2 style={{
                            fontSize: 'var(--text-h3-size)',
                            fontWeight: 'var(--text-h3-weight)',
                            lineHeight: 'var(--text-h3-lh)',
                            color: '#2e2a41',
                            margin: 0,
                        }}>
                            {title}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close drawer"
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0,
                            color: '#2e2a41',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 4,
                        }}
                    >
                        <Icon name="close" size={24} />
                    </button>
                </div>

                {/* Body */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-m)', flex: 1 }}>
                    {children}
                </div>
            </div>
        </>
    )
}
