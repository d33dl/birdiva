'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FlowShell } from '@/components/onboarding/FlowShell'
import { SourceChip } from '@/components/onboarding/SourceChip'
import { Button } from '@/components/ui/Button'
import { Note } from '@/components/ui/Note'
import { Textarea } from '@/components/ui/Textarea'
import { track } from '@/lib/analytics'
import { useOnboarding } from '@/lib/onboarding/store'
import { useFlowGuard } from '@/lib/onboarding/useFlowGuard'
import { segmentsFromBrief } from '@/lib/onboarding/targeting'
import { companyNameFrom, suggestedPositioning } from '@/lib/mock-data/onboarding'

const MAX_SUMMARY = 1200
const MAX_PROMPT = 500

/** Step 3: confirm what we read and set the targeting brief. Both are editable. */
export function ConfirmContent() {
    const ready = useFlowGuard(['source', 'user'])
    const router = useRouter()
    const source = useOnboarding((s) => s.source)
    const prompt = useOnboarding((s) => s.prompt)
    const setPrompt = useOnboarding((s) => s.setPrompt)
    const summary = useOnboarding((s) => s.summary)
    const setSummary = useOnboarding((s) => s.setSummary)
    const targeting = useOnboarding((s) => s.targeting)
    const setTargeting = useOnboarding((s) => s.setTargeting)
    const reset = useOnboarding((s) => s.reset)
    const [pending, setPending] = useState(false)

    if (!ready) return null

    // Industries named in the brief become the preselected segments.
    const detected = segmentsFromBrief(prompt)
    const canContinue = summary.trim().length > 0 && prompt.trim().length > 0

    function handleGenerate() {
        if (!canContinue) return
        setPending(true)
        track('targeting_confirmed', { industries: detected.length })
        setTargeting({
            ...targeting,
            industries: detected.length > 0 ? detected : targeting.industries,
            ...suggestedPositioning(source),
        })
        router.push('/get-started/generating')
    }

    return (
        <FlowShell
            current="confirm"
            title="Here's what we read"
            subtitle="Correct anything we got wrong, then tell us who to target."
            railFooter={
                <>
                    <SourceChip />
                    <p className="flow-rail-note">
                        <strong>You can change this later</strong>
                        Targeting lives in your settings — edit it and regenerate any time.
                    </p>
                </>
            }
        >
            <div className="flow-section">
                <Textarea
                    id="gtm-summary"
                    label={`Summary of ${companyNameFrom(source)}`}
                    hint="What we understood about your product. Edit it if we misread something."
                    value={summary}
                    maxLength={MAX_SUMMARY}
                    showCount
                    rows={9}
                    onChange={(e) => setSummary(e.target.value)}
                />
            </div>

            <div className="flow-section">
                <Textarea
                    id="gtm-prompt"
                    label="Who should we target?"
                    hint="Segment, geography, and industries. Edit this if we got it wrong."
                    value={prompt}
                    maxLength={MAX_PROMPT}
                    showCount
                    rows={4}
                    onChange={(e) => setPrompt(e.target.value)}
                />

                {detected.length > 0 && (
                    <Note tone="info" icon="category">
                        Industries detected: <strong>{detected.join(', ')}</strong> — refine these in
                        Target settings afterwards.
                    </Note>
                )}
            </div>

            <div className="flow-actions">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        track('flow_reset', { from: 'confirm' })
                        reset()
                        router.push('/')
                    }}
                >
                    Start over
                </Button>
                <Button
                    type="button"
                    variant="primary"
                    loading={pending}
                    disabled={!canContinue}
                    onClick={handleGenerate}
                >
                    Generate my GTM &rarr;
                </Button>
            </div>
        </FlowShell>
    )
}
