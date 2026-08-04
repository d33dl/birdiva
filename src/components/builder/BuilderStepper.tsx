'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/Button'

// ─── Types ────────────────────────────────────────────────────────────────────

interface BuilderStepperProps {
    campaignName: string
    /** 1-indexed current step (1–4). */
    currentStep: number
    onBack: () => void
    onNext: () => void
    onCampaignNameChange?: (name: string) => void
}

// ─── Constants ────────────────────────────────────────────────────────────────

const STEPS = [
    'Add contact list',
    'Assign senders',
    'Choose automation actions',
    'Start campaign',
]

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Left-side stepper panel for the campaign builder.
 * Shows the campaign name header, 4 numbered steps, and Back/Next CTAs.
 *
 * Props:
 *   campaignName  — shown in the header row
 *   currentStep   — active step (1-indexed); active=purple badge, past/future=light badge
 *   onBack        — called by Back button
 *   onNext        — called by Next button
 */
export function BuilderStepper({ campaignName, currentStep, onBack, onNext, onCampaignNameChange }: BuilderStepperProps) {
    const [editing, setEditing] = useState(false)
    const [draft, setDraft] = useState(campaignName)
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => { setDraft(campaignName) }, [campaignName])
    useEffect(() => { if (editing) inputRef.current?.focus() }, [editing])

    function commit() {
        const name = draft.trim() || campaignName
        setDraft(name)
        onCampaignNameChange?.(name)
        setEditing(false)
    }

    return (
        <div style={{
            width: 240,
            flexShrink: 0,
            borderRight: '1px solid #e9e5ff',
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            fontFamily: '"Google Sans Flex", sans-serif',
        }}>
            {/* Campaign name header */}
            <div style={{
                height: 56,
                display: 'flex',
                alignItems: 'center',
                padding: '0 20px',
                borderBottom: '1px solid #e9e5ff',
                flexShrink: 0,
            }}>
                {editing ? (
                    <input
                        ref={inputRef}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onBlur={commit}
                        onKeyDown={(e) => { if (e.key === 'Enter') commit() }}
                        style={{
                            fontSize: 15,
                            fontWeight: 700,
                            color: '#2e2a41',
                            fontFamily: '"Google Sans Flex", sans-serif',
                            border: 'none',
                            borderBottom: '1px solid #c7bfe9',
                            outline: 'none',
                            background: 'transparent',
                            width: '100%',
                            padding: 0,
                        }}
                    />
                ) : (
                    <span
                        onClick={() => setEditing(true)}
                        style={{ fontSize: 15, fontWeight: 700, color: '#2e2a41', cursor: 'text' }}
                    >
                        {campaignName}
                    </span>
                )}
            </div>

            {/* Step rows */}
            {STEPS.map((label, i) => {
                const num = i + 1
                const isActive = num === currentStep
                return (
                    <div
                        key={num}
                        style={{
                            height: 56,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '0 20px',
                            borderBottom: '1px solid #e9e5ff',
                            flexShrink: 0,
                        }}
                    >
                        {/* Step badge */}
                        <div style={{
                            width: 20,
                            height: 20,
                            borderRadius: 4,
                            backgroundColor: isActive ? '#7b61ff' : '#fbfaff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}>
                            <span style={{ fontSize: 11, color: isActive ? '#ffffff' : '#2e2a41', lineHeight: 1 }}>
                                {num}
                            </span>
                        </div>

                        {/* Step label */}
                        <span style={{ fontSize: 13, color: '#2e2a41', lineHeight: '20px' }}>
                            {label}
                        </span>
                    </div>
                )
            })}

            {/* Spacer */}
            <div style={{ flex: 1 }} />

            {/* Back / Next */}
            <div style={{
                height: 56,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '0 20px',
                flexShrink: 0,
            }}>
                <Button variant="secondary" size="sm" onClick={onBack} style={{ flex: 1 }}>
                    Back
                </Button>
                <Button variant="primary" size="sm" onClick={onNext} style={{ flex: 1 }}>
                    Next
                </Button>
            </div>
        </div>
    )
}
