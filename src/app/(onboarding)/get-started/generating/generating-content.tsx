'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FlowShell } from '@/components/onboarding/FlowShell'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StageList } from '@/components/ui/StageList'
import { useOnboarding } from '@/lib/onboarding/store'
import { useFlowGuard } from '@/lib/onboarding/useFlowGuard'
import { track } from '@/lib/analytics'
import { GENERATION_STAGES, TOTAL_GENERATION_MS, companyNameFrom } from '@/lib/mock-data/onboarding'

const TICK_MS = 80

/** Index of the scripted stage running at `elapsed` ms. */
function stageIndexAt(elapsed: number): number {
    let cumulative = 0
    for (let i = 0; i < GENERATION_STAGES.length; i++) {
        cumulative += GENERATION_STAGES[i].duration
        if (elapsed < cumulative) return i
    }
    return GENERATION_STAGES.length - 1
}

/**
 * The first generation of a report. Regenerations happen in place on the report
 * itself, so a visit here once a report exists just goes back to it.
 */
export function GeneratingContent() {
    const ready = useFlowGuard(['source', 'user'])
    const router = useRouter()
    const source = useOnboarding((s) => s.source)
    const startedAt = useOnboarding((s) => s.generationStartedAt)
    const hasGenerated = useOnboarding((s) => s.hasGenerated)
    const startGeneration = useOnboarding((s) => s.startGeneration)
    const markGenerated = useOnboarding((s) => s.markGenerated)

    const [elapsed, setElapsed] = useState(0)
    // Set once this page has finished its run. It guards against starting a new
    // run in the render between markGenerated() and the route change landing.
    const doneRef = useRef(false)

    useEffect(() => {
        if (!ready) return
        if (hasGenerated) {
            if (!doneRef.current) router.replace('/get-started/preview')
            return
        }
        if (startedAt === null && !doneRef.current) {
            startGeneration()
            track('generation_started')
        }
    }, [ready, hasGenerated, startedAt, startGeneration, router])

    useEffect(() => {
        if (!ready || hasGenerated || startedAt === null) return

        let id: number | undefined

        function tick() {
            if (doneRef.current) return
            const next = Date.now() - (startedAt as number)
            setElapsed(next)

            if (next >= TOTAL_GENERATION_MS) {
                doneRef.current = true
                // `id` may not exist yet — the first tick runs before the interval is
                // created, e.g. when returning after the run should have finished.
                if (id !== undefined) window.clearInterval(id)
                markGenerated()
                track('generation_completed')
                router.replace('/get-started/preview')
            }
        }

        tick()
        if (!doneRef.current) id = window.setInterval(tick, TICK_MS)
        return () => {
            if (id !== undefined) window.clearInterval(id)
        }
    }, [ready, hasGenerated, startedAt, markGenerated, router])

    if (!ready || hasGenerated) return null

    const activeIndex = stageIndexAt(elapsed)
    const percent = Math.min(100, Math.round((elapsed / TOTAL_GENERATION_MS) * 100))

    return (
        <FlowShell
            current="generating"
            title={`Building the GTM for ${companyNameFrom(source)}`}
            subtitle="This usually takes under a minute. You can leave this page — we'll pick up where we left off."
            railFooter={
                <p className="flow-rail-note">
                    <strong>Ten sections</strong>
                    Summary, product, geography, segment, industries, ICP, signals, accounts, cadences,
                    next steps.
                </p>
            }
        >
            <div className="flow-section">
                <ProgressBar value={percent} label="Generation progress" showValue />
                <StageList stages={GENERATION_STAGES} activeIndex={activeIndex} />

                {/* Announce stage changes without flooding the screen reader. */}
                <span className="sr-only" aria-live="polite" aria-atomic="true">
                    {`${percent}% — ${GENERATION_STAGES[activeIndex].label}`}
                </span>
            </div>
        </FlowShell>
    )
}
