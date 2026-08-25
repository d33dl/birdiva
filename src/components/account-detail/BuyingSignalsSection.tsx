'use client'

import type { BuyingSignal } from '@/types/account-detail'

function SourceBadge({ n }: { n: number }) {
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            minWidth: 13, height: 16, padding: '0 4px', borderRadius: 4,
            fontSize: 10, fontWeight: 600, color: '#7b61ff', backgroundColor: '#f4f2ff',
        }}>
            {n}
        </span>
    )
}

function renderWithSources(text: string) {
    const parts = text.split(/(\[\d+\])/)
    if (parts.length === 1) return text
    return parts.map((part, i) => {
        const m = part.match(/^\[(\d+)\]$/)
        if (m) return <SourceBadge key={i} n={Number(m[1])} />
        return part ? <span key={i}>{part}</span> : null
    })
}

interface BuyingSignalsSectionProps {
    oneLiner: string
    signals: BuyingSignal[]
}

export function BuyingSignalsSection({ oneLiner, signals }: BuyingSignalsSectionProps) {
    const HEADER: React.CSSProperties = {
        fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500,
        lineHeight: 'var(--text-caption-lg-lh)', padding: '0 20px',
    }
    const CELL: React.CSSProperties = {
        fontSize: 'var(--text-body-content-size)', color: '#2e2a41',
        lineHeight: 'var(--text-body-content-lh)', padding: '18px 20px',
    }

    const COL_ID: React.CSSProperties = { width: 56, flexShrink: 0 }
    const COL_SIGNAL: React.CSSProperties = { width: 180, flexShrink: 0 }
    const COL_TYPE: React.CSSProperties = { width: 140, flexShrink: 0 }
    const COL_WHY: React.CSSProperties = { flex: '1 1 0', minWidth: 200 }
    const COL_WHERE: React.CSSProperties = { flex: '1 1 0', minWidth: 200 }
    const COL_STRENGTH: React.CSSProperties = { width: 120, flexShrink: 0 }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{
                fontSize: 'var(--text-body-default-size)',
                lineHeight: 'var(--text-body-default-lh)',
                color: '#7e7c8b', margin: 0,
            }}>
                {oneLiner}
            </p>

            <div style={{
                borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff',
                backgroundColor: '#ffffff',
            }}>
                {/* Header row */}
                <div style={{
                    display: 'flex', borderBottom: '1px solid #F4F2FF',
                    backgroundColor: '#fbfaff', height: 56, alignItems: 'center',
                }}>
                    <span style={{ ...HEADER, ...COL_ID }}>#</span>
                    <span style={{ ...HEADER, ...COL_SIGNAL }}>Signal</span>
                    <span style={{ ...HEADER, ...COL_TYPE }}>Type</span>
                    <span style={{ ...HEADER, ...COL_WHY }}>Why it predicts need for *DBE specifically*</span>
                    <span style={{ ...HEADER, ...COL_WHERE }}>Where it is researched</span>
                    <span style={{ ...HEADER, ...COL_STRENGTH }}>Strength</span>
                </div>

                {/* Data rows */}
                {signals.map((signal, i) => (
                    <div key={signal.id} style={{
                        display: 'flex',
                        borderBottom: i < signals.length - 1 ? '1px solid #F4F2FF' : 'none',
                        minHeight: 56, alignItems: 'flex-start',
                    }}>
                        <span style={{ ...CELL, ...COL_ID, fontWeight: 500 }}>{signal.id}</span>
                        <span style={{ ...CELL, ...COL_SIGNAL }}>{renderWithSources(signal.signal)}</span>
                        <span style={{ ...CELL, ...COL_TYPE }}>{signal.type}</span>
                        <span style={{ ...CELL, ...COL_WHY }}>{renderWithSources(signal.whyPredicts)}</span>
                        <span style={{ ...CELL, ...COL_WHERE }}>{renderWithSources(signal.whereResearched)}</span>
                        <span style={{ ...CELL, ...COL_STRENGTH, fontWeight: 500 }}>{signal.strength}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
