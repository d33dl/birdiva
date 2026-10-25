'use client'

import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'
import { StepIndicator, type Step } from '@/components/ui/StepIndicator'
import type { FlowStep } from '@/lib/onboarding/types'

const STEPS: Step[] = [
    { key: 'source', label: 'Your material' },
    { key: 'sign-in', label: 'Sign in' },
    { key: 'confirm', label: 'Confirm targeting' },
    { key: 'generating', label: 'Generating' },
    { key: 'preview', label: 'Your GTM' },
]

export interface FlowShellProps {
    current: FlowStep
    title: string
    subtitle?: string
    /** Rendered at the foot of the left rail — context about this run. */
    railFooter?: ReactNode
    /** Full-bleed strip pinned to the bottom of the right panel. */
    footer?: ReactNode
    children: ReactNode
}

/**
 * Two-panel onboarding frame: a fixed context rail on the left, the step itself
 * on the right. Mirrors the checkout layout so the whole flow reads as one piece.
 */
export function FlowShell({ current, title, subtitle, railFooter, footer, children }: FlowShellProps) {
    const headingRef = useRef<HTMLHeadingElement>(null)

    // Each step is a route change; move focus to its heading so assistive tech
    // announces the new step rather than leaving focus on <body>.
    useEffect(() => {
        headingRef.current?.focus()
    }, [current])

    return (
        <div className="flow">
            <aside className="flow-rail">
                <div className="flow-rail-inner">
                    <Link href="/" className="flow-logo">
                        <img src="/logo.svg" alt="Birdiva" width={80} height={19} />
                    </Link>

                    <StepIndicator
                        steps={STEPS}
                        currentKey={current}
                        orientation="vertical"
                        numbered
                    />

                    {railFooter && <div className="flow-rail-foot">{railFooter}</div>}
                </div>
            </aside>

            <main className="flow-main">
                <div className="flow-main-inner">
                    <h1 className="flow-title" tabIndex={-1} ref={headingRef}>
                        {title}
                    </h1>
                    {subtitle && <p className="flow-subtitle">{subtitle}</p>}
                    <div className="flow-body">{children}</div>
                </div>

                {footer && <div className="flow-main-foot">{footer}</div>}
            </main>
        </div>
    )
}
