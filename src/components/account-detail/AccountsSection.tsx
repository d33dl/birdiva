'use client'

import type { DetailedAccount, AccountsSectionData } from '@/types/account-detail'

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

function StatsBar({ stats, atGlanceText }: {
    stats: AccountsSectionData['stats']
    atGlanceText: string
}) {
    const statBoxStyle: React.CSSProperties = {
        flex: '1 1 0', padding: '12px 16px', backgroundColor: '#fbfaff',
        borderRadius: 8, border: '1px solid #e9e5ff',
        display: 'flex', flexDirection: 'column', gap: 4,
    }
    const statLabel: React.CSSProperties = {
        fontSize: 12, color: '#7e7c8b', fontWeight: 400, lineHeight: '20px',
    }
    const statValue: React.CSSProperties = {
        fontSize: 15, fontWeight: 700, lineHeight: '23px', color: '#2e2a41',
    }

    return (
        <div style={{ display: 'flex', gap: 16 }}>
            <div style={{
                flex: '2 1 0', padding: '12px 16px', backgroundColor: '#fbfaff',
                borderRadius: 8, border: '1px solid #e9e5ff',
                display: 'flex', flexDirection: 'column', gap: 4,
            }}>
                <span style={statLabel}>At a glance</span>
                <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '23px', color: '#2e2a41' }}>
                    {atGlanceText}
                </span>
            </div>
            <div style={statBoxStyle}>
                <span style={statLabel}>Researched</span>
                <span style={statValue}>{stats.researched}</span>
            </div>
            <div style={statBoxStyle}>
                <span style={statLabel}>Tier 1</span>
                <span style={statValue}>{stats.tier1}</span>
            </div>
            <div style={statBoxStyle}>
                <span style={statLabel}>Tier 2</span>
                <span style={statValue}>{stats.tier2}</span>
            </div>
            <div style={statBoxStyle}>
                <span style={statLabel}>Mean fit</span>
                <span style={statValue}>{stats.meanFit}</span>
            </div>
        </div>
    )
}

function AccountCard({ account }: { account: DetailedAccount }) {
    const tierBg = account.tier === 1 ? 'rgba(65,219,182,0.1)' : '#f4f2ff'
    const scoreBoxStyle: React.CSSProperties = {
        width: 258, padding: '12px 16px', backgroundColor: '#fbfaff',
        borderRadius: 8, border: '1px solid #e9e5ff',
        display: 'flex', flexDirection: 'column', gap: 4,
        flexShrink: 0,
    }

    const HEADER: React.CSSProperties = {
        fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500,
        lineHeight: 'var(--text-caption-lg-lh)', padding: '0 20px',
    }
    const CELL: React.CSSProperties = {
        fontSize: 'var(--text-body-content-size)', color: '#2e2a41',
        lineHeight: 'var(--text-body-content-lh)', padding: '18px 20px',
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Featured account header */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '7px 0',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: '1 1 0' }}>
                    <div style={{
                        width: 80, height: 80, borderRadius: '50%',
                        backgroundColor: '#2e2a41',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <span style={{ fontSize: 28, fontWeight: 700, color: '#ffffff' }}>{account.initials}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                        <span style={{
                            fontSize: 12, color: '#7e7c8b', lineHeight: '20px',
                            display: 'flex', alignItems: 'center', gap: 4,
                        }}>
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', height: 18,
                                padding: '0 6px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                                backgroundColor: tierBg, color: '#2e2a41',
                            }}>
                                {account.tierLabel}
                            </span>
                        </span>
                        <span style={{
                            fontSize: 18, fontWeight: 700, lineHeight: '24px', color: '#2e2a41',
                        }}>
                            {account.name}
                        </span>
                        <span style={{
                            fontSize: 'var(--text-body-default-size)',
                            lineHeight: 'var(--text-body-default-lh)',
                            color: '#7e7c8b',
                        }}>
                            {account.type}
                        </span>
                    </div>
                </div>

                {/* Score boxes */}
                <div style={{ display: 'flex', gap: 12, flexShrink: 0 }}>
                    <div style={scoreBoxStyle}>
                        <span style={{ fontSize: 12, color: '#7e7c8b', fontWeight: 400, lineHeight: '20px' }}>Composite fit</span>
                        <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '23px', color: '#2e2a41' }}>
                            {account.compositeFit} <span style={{ fontWeight: 400, color: '#7e7c8b' }}>/ 100</span>
                        </span>
                    </div>
                    <div style={scoreBoxStyle}>
                        <span style={{ fontSize: 12, color: '#7e7c8b', fontWeight: 400, lineHeight: '20px' }}>Buying signals</span>
                        <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '23px', color: '#2e2a41' }}>
                            {account.buyingSignals} <span style={{ fontWeight: 400, color: '#7e7c8b' }}>/ 100</span>
                        </span>
                    </div>
                </div>
            </div>

            {/* Context paragraph */}
            <p style={{
                fontSize: 'var(--text-body-default-size)',
                lineHeight: 'var(--text-body-default-lh)',
                color: '#2e2a41', margin: 0,
            }}>
                {renderWithSources(account.contextParagraph)}
            </p>

            {/* Property table */}
            <div style={{
                borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff',
                backgroundColor: '#ffffff',
            }}>
                {account.properties.map((row, i) => (
                    <div key={row.label} style={{
                        display: 'flex',
                        borderBottom: i < account.properties.length - 1 ? '1px solid #F4F2FF' : 'none',
                        minHeight: 56,
                    }}>
                        <div style={{
                            width: 200, flexShrink: 0, padding: '18px 20px',
                            borderRight: '1px solid #F4F2FF',
                            backgroundColor: '#fbfaff',
                        }}>
                            <span style={{
                                fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 400,
                                lineHeight: 'var(--text-caption-lg-lh)',
                            }}>
                                {row.label}
                            </span>
                        </div>
                        <div style={{ flex: 1, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                            <span style={{
                                fontSize: 'var(--text-body-content-size)', color: '#2e2a41',
                                lineHeight: 'var(--text-body-content-lh)',
                            }}>
                                {renderWithSources(typeof row.value === 'string' ? row.value : Array.isArray(row.value) ? row.value.join('; ') : '')}
                            </span>
                            {row.sources?.map(s => (
                                <SourceBadge key={s} n={s} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Scoring criteria table */}
            {account.scoringCriteria.length > 0 && (
                <div style={{
                    borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff',
                    backgroundColor: '#ffffff',
                }}>
                    <div style={{
                        display: 'flex', borderBottom: '1px solid #F4F2FF',
                        backgroundColor: '#fbfaff', height: 56, alignItems: 'center',
                    }}>
                        <span style={{ ...HEADER, width: 200, flexShrink: 0 }}>Criterion</span>
                        <span style={{ ...HEADER, width: 260, flexShrink: 0 }}>Score</span>
                        <span style={{ ...HEADER, width: 260, flexShrink: 0 }}>Weight</span>
                        <span style={{ ...HEADER, flex: 1 }}>Evidence</span>
                    </div>
                    {account.scoringCriteria.map((row, i) => (
                        <div key={`${row.criterion}-${i}`} style={{
                            display: 'flex',
                            borderBottom: i < account.scoringCriteria.length - 1 ? '1px solid #F4F2FF' : 'none',
                            minHeight: 56, alignItems: 'flex-start',
                        }}>
                            <span style={{ ...CELL, width: 200, flexShrink: 0, fontWeight: 500 }}>{row.criterion}</span>
                            <span style={{ ...CELL, width: 260, flexShrink: 0 }}>{row.score}</span>
                            <span style={{ ...CELL, width: 260, flexShrink: 0 }}>{row.weight}</span>
                            <span style={{ ...CELL, flex: 1 }}>{renderWithSources(row.evidence)}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

interface AccountsSectionProps {
    data: AccountsSectionData
}

export function AccountsSection({ data }: AccountsSectionProps) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{
                fontSize: 'var(--text-body-default-size)',
                lineHeight: 'var(--text-body-default-lh)',
                color: '#7e7c8b', margin: 0,
            }}>
                {data.oneLiner}
            </p>

            <StatsBar stats={data.stats} atGlanceText={data.atGlanceText} />

            <p style={{
                fontSize: 'var(--text-body-default-size)',
                lineHeight: 'var(--text-body-default-lh)',
                color: '#2e2a41', margin: 0,
            }}>
                {data.methodology}
            </p>

            {data.accounts.map((account) => (
                <AccountCard key={account.name} account={account} />
            ))}
        </div>
    )
}
