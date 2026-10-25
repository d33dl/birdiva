import type { ReactNode } from 'react'

/** Numbered citation marker, e.g. the "[2]" in generated report copy. */
export function SourceBadge({ n }: { n: number }) {
    return <span className="report-source-badge">{n}</span>
}

/**
 * Replaces inline "[n]" citations in generated text with badges.
 * Shared by every report section so the markup can't drift apart.
 */
export function renderWithSources(text: string): ReactNode {
    const parts = text.split(/(\[\d+\])/)
    if (parts.length === 1) return text

    return parts.map((part, i) => {
        const match = part.match(/^\[(\d+)\]$/)
        if (match) return <SourceBadge key={i} n={Number(match[1])} />
        return part ? <span key={i}>{part}</span> : null
    })
}
