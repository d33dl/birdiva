'use client'

import type { ReactNode } from 'react'
import { Chip } from '@/components/ui/Chip'
import { Icon } from '@/components/ui/Icon'
import type { CampaignPhase } from '@/lib/campaigns/types'

/** Page frame shared by the campaign screens. */
export function CampaignPage({ children }: { children: ReactNode }) {
    return <div className="cmp-page">{children}</div>
}

export function PageHeader({ title, subtitle, actions, back }: {
    title: ReactNode
    subtitle?: ReactNode
    actions?: ReactNode
    back?: ReactNode
}) {
    return (
        <header className="cmp-header">
            <div className="cmp-header-copy">
                {back}
                <h1 className="cmp-title">{title}</h1>
                {subtitle && <p className="cmp-subtitle">{subtitle}</p>}
            </div>
            {actions && <div className="cmp-header-actions">{actions}</div>}
        </header>
    )
}

export function SectionTitle({ children, count }: { children: ReactNode; count?: number }) {
    return (
        <h2 className="cmp-section-title">
            {children}
            {count !== undefined && <span className="cmp-section-count">{count}</span>}
        </h2>
    )
}

const PHASE: Record<CampaignPhase, { label: string; icon: string; tone: 'default' | 'accent' | 'success' }> = {
    generating: { label: 'Generating', icon: 'progress_activity', tone: 'default' },
    'needs-sender': { label: 'Needs a sender', icon: 'person_alert', tone: 'default' },
    'awaiting-approval': { label: 'Awaiting approval', icon: 'pending_actions', tone: 'accent' },
    live: { label: 'Live', icon: 'radio_button_checked', tone: 'success' },
    paused: { label: 'Paused', icon: 'pause_circle', tone: 'default' },
    drained: { label: 'Pipeline drained', icon: 'inventory', tone: 'default' },
}

export function PhaseChip({ phase }: { phase: CampaignPhase }) {
    const p = PHASE[phase]
    return (
        <Chip
            size="sm"
            tone={p.tone}
            leading={<Icon name={p.icon} size={14} className={phase === 'generating' ? 'cmp-spin' : undefined} />}
        >
            {p.label}
        </Chip>
    )
}

export const pct = (n: number) => `${Math.round(n * 100)}%`

export const fmt = (n: number) => n.toLocaleString('en-US')

/** "Day 3" from fractional campaign days. */
export const dayLabel = (d: number) => `Day ${Math.max(1, Math.ceil(d))}`
