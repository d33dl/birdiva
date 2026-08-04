'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { use } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { TABLE_ROW_HEIGHT, TABLE_BORDER, TableScoreBadge } from '@/components/ui/TablePrimitives'
import { CircleFlag } from '@/components/ui/CircleFlag'
import { getAccountDetail } from '@/lib/mock-data/account-detail'
import type { AccountVerdict } from '@/types/accounts'
import type {
    ReportMeta, ReportSectionDef, IndustryRow, TargetAccountRow,
    OutreachCadence, OutreachMessage,
} from '@/types/account-detail'

// ─── Shared helpers ──────────────────────────────────────────────────────────

function getScoreLabel(score: number): { label: string; bg: string } {
    if (score >= 80) return { label: 'Excellent', bg: 'rgba(65,219,182,0.15)' }
    if (score >= 65) return { label: 'Good', bg: 'rgba(65,219,182,0.1)' }
    if (score >= 50) return { label: 'Fair', bg: 'rgba(255,206,111,0.15)' }
    return { label: 'Low', bg: '#f4f2ff' }
}

function StatusBadge({ status }: { status: 'carry' | 'regenerating' }) {
    const bg = status === 'carry' ? 'rgba(65,219,182,0.1)' : 'rgba(255,206,111,0.1)'
    const label = status === 'carry' ? 'Carry' : 'Regenerating'
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', height: 20,
            padding: '0 6px', borderRadius: 4, fontSize: 11,
            backgroundColor: bg, color: '#2e2a41', whiteSpace: 'nowrap',
        }}>
            {label}
        </span>
    )
}

// ─── Section number badge ───────────────────────────────────────────────────

function SectionNumber({ n }: { n: string }) {
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 24, height: 24, borderRadius: '50%',
            backgroundColor: '#2e2a41', color: '#ffffff',
            fontSize: 11, fontWeight: 600, flexShrink: 0,
        }}>
            {n}
        </span>
    )
}

// ─── Card row helper (label on left, value on right) ────────────────────────

function CardRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div style={{
            display: 'flex', alignItems: 'center',
            height: 28,
        }}>
            <span style={{
                fontSize: 13, lineHeight: '20px', color: '#7e7c8b',
                fontFamily: '"Google Sans Flex", sans-serif', fontWeight: 400,
                flexShrink: 0,
            }}>{label}</span>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                {children}
            </div>
        </div>
    )
}

function ValueTag({ children }: { children: React.ReactNode }) {
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', height: 26,
            padding: '0 8px', borderRadius: 6, fontSize: 13, lineHeight: '20px',
            backgroundColor: '#f4f2ff', color: '#2e2a41',
            fontFamily: '"Google Sans Flex", sans-serif', fontWeight: 400,
        }}>
            {children}
        </span>
    )
}

function ValueNumber({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'score' }) {
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', height: 26,
            padding: '0 8px', borderRadius: 6, fontSize: 15, lineHeight: '22px',
            fontWeight: 700, color: '#2e2a41',
            fontFamily: '"Google Sans Flex", sans-serif',
            backgroundColor: variant === 'score' ? '#41dbb61a' : '#f4f2ff',
        }}>
            {children}
        </span>
    )
}

// ─── Brief cards (Figma 2-column layout) ────────────────────────────────────

function CardShell({ number, title, children, onClick }: {
    number: string
    title: string
    children: React.ReactNode
    onClick?: () => void
}) {
    return (
        <div
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
            onClick={onClick}
            onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick() } : undefined}
            onMouseEnter={onClick ? (e) => {
                e.currentTarget.style.borderColor = '#c7bfe9'
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(46,30,126,0.08)'
            } : undefined}
            onMouseLeave={onClick ? (e) => {
                e.currentTarget.style.borderColor = '#e9e5ff'
                e.currentTarget.style.boxShadow = 'none'
            } : undefined}
            style={{
                backgroundColor: '#ffffff', borderRadius: 12, padding: 20,
                border: '1px solid #e9e5ff',
                display: 'flex', flexDirection: 'column',
                fontFamily: '"Google Sans Flex", sans-serif',
                cursor: onClick ? 'pointer' : undefined,
                transition: 'border-color 120ms, box-shadow 120ms',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 32 }}>
                <SectionNumber n={number} />
                <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '22px', color: '#2e2a41' }}>{title}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                {children}
            </div>
        </div>
    )
}

function ExecSummaryCard({ meta, summary }: { meta: ReportMeta; summary: string[] }) {
    return (
        <CardShell number="0" title="Exec summary">
            <CardRow label="Score:">
                <ValueNumber variant="score">{meta.fitScore}</ValueNumber>
            </CardRow>
            <p style={{
                fontSize: 13, lineHeight: '20px', color: '#7e7c8b', margin: 0,
                fontWeight: 400,
                overflow: 'hidden', display: '-webkit-box',
                WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' as const,
            }}>
                {summary[0]}
            </p>
        </CardShell>
    )
}

function ProductCard() {
    return (
        <CardShell number="1" title="Product & Competitive">
            <CardRow label="Tags:">
                <ValueTag>Unique</ValueTag>
                <ValueTag>Growing fast</ValueTag>
                <ValueTag>Low switching</ValueTag>
            </CardRow>
            <CardRow label="Market:">
                <ValueTag>Growing</ValueTag>
            </CardRow>
            <CardRow label="Market:">
                <ValueTag>Mid scaled</ValueTag>
            </CardRow>
        </CardShell>
    )
}

const GEO_TIER1 = [
    { code: 'cz', name: 'Czechia' },
    { code: 'fr', name: 'France' },
    { code: 'pl', name: 'Poland' },
]
const GEO_TIER2 = [
    { code: 'cz', name: 'Czechia' },
    { code: 'fr', name: 'France' },
    { code: 'pl', name: 'Poland' },
]

function GeoFlagList({ flags }: { flags: { code: string; name: string }[] }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {flags.map(f => (
                <span key={f.code + f.name} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    height: 26, padding: '0 8px', borderRadius: 6,
                    fontSize: 13, lineHeight: '20px', color: '#2e2a41', fontWeight: 400,
                    backgroundColor: '#f4f2ff',
                }}>
                    <CircleFlag code={f.code} size="sm" />
                    {f.name}
                </span>
            ))}
        </div>
    )
}

function GeographyCard() {
    return (
        <CardShell number="2" title="Geography">
            <CardRow label="Tier 1:">
                <GeoFlagList flags={GEO_TIER1} />
            </CardRow>
            <CardRow label="Tier 2:">
                <GeoFlagList flags={GEO_TIER2} />
            </CardRow>
        </CardShell>
    )
}

function SegmentCard() {
    return (
        <CardShell number="3" title="Segment">
            <CardRow label="Revenue:">
                <ValueTag>€8-25B</ValueTag>
            </CardRow>
            <CardRow label="HQ location:">
                <ValueTag>EU + India</ValueTag>
            </CardRow>
        </CardShell>
    )
}

function IndustryTargetsCard({ industries }: { industries: IndustryRow[] }) {
    const selected = industries.filter(i => i.verdict === 'Selected')
    return (
        <CardShell number="4" title="Industry targets">
            <CardRow label="Selected:">
                <ValueNumber>{selected.length}</ValueNumber>
            </CardRow>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {selected.map(ind => (
                    <ValueTag key={ind.rank}>{ind.vertical}</ValueTag>
                ))}
            </div>
        </CardShell>
    )
}

const ICP_DEPARTMENTS = ['BD/New markets', 'Quality/Cert', 'Engineering', 'C-Suite']

function ICPMapCard() {
    return (
        <CardShell number="5" title="ICP Map">
            <CardRow label="Departments:">
                <ValueNumber>4</ValueNumber>
            </CardRow>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {ICP_DEPARTMENTS.map(d => (
                    <ValueTag key={d}>{d}</ValueTag>
                ))}
            </div>
        </CardShell>
    )
}

function TargetAccountsSignalsCard({ accounts }: { accounts: TargetAccountRow[] }) {
    return (
        <CardShell number="6" title="Target accounts & buying signals">
            <CardRow label="Accounts:">
                <ValueNumber>{accounts.length}</ValueNumber>
            </CardRow>
            <CardRow label="Signals:">
                <ValueNumber>2</ValueNumber>
            </CardRow>
        </CardShell>
    )
}

function OutreachCadencesCard({ cadences }: { cadences: OutreachCadence[] }) {
    const msgCount = cadences.reduce((s, c) => s + c.messages.length, 0)
    return (
        <CardShell number="7" title="Outreach cadences">
            <CardRow label="Cadences:">
                <ValueNumber>{cadences.length}</ValueNumber>
            </CardRow>
            <CardRow label="Messages:">
                <ValueNumber>{msgCount}</ValueNumber>
            </CardRow>
        </CardShell>
    )
}

// ─── Next steps checklist panel ─────────────────────────────────────────────

function NextStepsPanel({ steps }: { steps: string[] }) {
    const [checked, setChecked] = useState<Record<number, boolean>>({})

    function toggle(i: number) {
        setChecked(s => ({ ...s, [i]: !s[i] }))
    }

    return (
        <div style={{
            backgroundColor: '#ffffff', borderRadius: 12, padding: 20,
            border: '1px solid #c7bfe9',
            display: 'flex', flexDirection: 'column', gap: 8,
        }}>
            <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '22px', color: '#2e2a41', fontFamily: '"Google Sans Flex", sans-serif' }}>Next steps</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {steps.map((step, i) => (
                    <label key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={checked[i] || false}
                            onChange={() => toggle(i)}
                            style={{
                                width: 16, height: 16, maxWidth: 16, maxHeight: 16,
                                flexShrink: 0, marginTop: 2,
                                accentColor: '#7b61ff', cursor: 'pointer',
                            }}
                        />
                        <span style={{
                            fontSize: 13, lineHeight: '20px', color: '#7e7c8b',
                            fontWeight: 400,
                            textDecoration: checked[i] ? 'line-through' : 'none',
                            opacity: checked[i] ? 0.5 : 1,
                        }}>
                            {step}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    )
}

// ─── Full section content components ─────────────────────────────────────────

function ExecutiveSummaryContent({ paragraphs }: { paragraphs: string[] }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {paragraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 14, lineHeight: '22px', color: '#2e2a41', margin: 0 }}>
                    {p}
                </p>
            ))}
        </div>
    )
}

const GEO_DATA = {
    tier1: [
        { code: 'fr', name: 'France', label: 'New-build EPR2 programme' },
        { code: 'cz', name: 'Czech Republic', label: 'Dukovany II reactor project' },
        { code: 'pl', name: 'Poland', label: 'First nuclear programme' },
        { code: 'gb', name: 'United Kingdom', label: 'SMR competition, Hinkley Point C' },
    ],
    tier2: [
        { code: 'bg', name: 'Bulgaria', label: 'Kozloduy expansion' },
        { code: 'ro', name: 'Romania', label: 'Cernavodă units 3-4' },
        { code: 'se', name: 'Sweden', label: 'Fleet life extensions' },
        { code: 'fi', name: 'Finland', label: 'Olkiluoto 3 operational' },
        { code: 'nl', name: 'Netherlands', label: 'Borssele replacement study' },
    ],
    other: [
        { code: 'in', name: 'India', label: 'DAE fleet expansion' },
    ],
}

function GeographyContent() {
    const cellLabel: React.CSSProperties = { fontSize: 13, color: '#2e2a41', fontWeight: 500 }
    const cellMuted: React.CSSProperties = { fontSize: 13, color: '#7e7c8b', fontWeight: 400 }
    const tierBadge = (tier: string, color: string): React.CSSProperties => ({
        display: 'inline-flex', alignItems: 'center', height: 22,
        padding: '0 8px', borderRadius: 4, fontSize: 11, fontWeight: 600,
        backgroundColor: color, color: '#2e2a41', whiteSpace: 'nowrap',
    })

    function renderRows(rows: { code: string; name: string; label: string }[]) {
        return rows.map(r => (
            <div key={r.code} style={{
                display: 'flex', alignItems: 'center', height: 44,
                borderBottom: '1px solid #F4F2FF', padding: '0 16px', gap: 12,
            }}>
                <CircleFlag code={r.code} size="sm" />
                <span style={{ ...cellLabel, width: 140, flexShrink: 0 }}>{r.name}</span>
                <span style={cellMuted}>{r.label}</span>
            </div>
        ))
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontSize: 13, lineHeight: '20px', color: '#7e7c8b', margin: 0 }}>
                Geography was specified by the client (EU + India). Tier 1 markets have active reactor programmes creating near-term procurement demand.
            </p>
            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff' }}>
                {/* Tier 1 header */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 8, height: 36,
                    padding: '0 16px', backgroundColor: '#fbfaff',
                    borderBottom: '1px solid #F4F2FF',
                }}>
                    <span style={tierBadge('1', 'rgba(65,219,182,0.12)')}>Tier 1</span>
                    <span style={{ fontSize: 12, color: '#7e7c8b' }}>Primary markets</span>
                </div>
                {renderRows(GEO_DATA.tier1)}

                {/* Tier 2 header */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 8, height: 36,
                    padding: '0 16px', backgroundColor: '#fbfaff',
                    borderBottom: '1px solid #F4F2FF',
                }}>
                    <span style={tierBadge('2', '#f4f2ff')}>Tier 2</span>
                    <span style={{ fontSize: 12, color: '#7e7c8b' }}>Fast-follow</span>
                </div>
                {renderRows(GEO_DATA.tier2)}

                {/* Other */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 8, height: 36,
                    padding: '0 16px', backgroundColor: '#fbfaff',
                    borderBottom: '1px solid #F4F2FF',
                }}>
                    <span style={tierBadge('', '#f4f2ff')}>Other</span>
                </div>
                {renderRows(GEO_DATA.other)}
            </div>
        </div>
    )
}

function IndustryTable({ rows }: { rows: IndustryRow[] }) {
    const ROW_H = TABLE_ROW_HEIGHT
    const BORDER = TABLE_BORDER
    const hs: React.CSSProperties = {
        fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)',
        color: '#2e2a41', whiteSpace: 'nowrap',
    }
    return (
        <div style={{ backgroundColor: '#fbfaff', borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff' }}>
            <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER }}>
                <div style={{ width: 48, flexShrink: 0, padding: '0 16px' }}><span style={hs}>#</span></div>
                <div style={{ flex: '1 1 0', minWidth: 200, padding: '0 16px' }}><span style={hs}>Vertical</span></div>
                <div style={{ width: 100, flexShrink: 0, padding: '0 16px' }}><span style={hs}>Verdict</span></div>
                <div style={{ flex: '1 1 0', minWidth: 180, padding: '0 16px' }}><span style={hs}>Reason</span></div>
            </div>
            {rows.map(row => {
                const sel = row.verdict === 'Selected'
                return (
                    <div key={row.rank} style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER }}>
                        <div style={{ width: 48, flexShrink: 0, padding: '0 16px' }}>
                            <span style={{ fontSize: 13, color: '#7e7c8b' }}>{row.rank}</span>
                        </div>
                        <div style={{ flex: '1 1 0', minWidth: 200, padding: '0 16px' }}>
                            <span style={{ fontSize: 13, color: '#2e2a41', fontWeight: 500 }}>{row.vertical}</span>
                        </div>
                        <div style={{ width: 100, flexShrink: 0, padding: '0 16px' }}>
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', height: 20,
                                padding: '0 6px', borderRadius: 4, fontSize: 11,
                                backgroundColor: sel ? 'rgba(65,219,182,0.1)' : '#f4f2ff',
                                color: sel ? '#2e2a41' : '#7e7c8b',
                            }}>
                                {row.verdict}
                            </span>
                        </div>
                        <div style={{ flex: '1 1 0', minWidth: 180, padding: '0 16px', overflow: 'hidden' }}>
                            <span style={{ fontSize: 13, color: '#7e7c8b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                                {row.reason}
                            </span>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

function AccountSignalCell({ account }: { account: TargetAccountRow }) {
    const [copied, setCopied] = useState(false)
    const score = getScoreLabel(account.composite)

    function handleCopy() {
        navigator.clipboard.writeText(account.thesis).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '16px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{
                        display: 'inline-flex', alignItems: 'center', height: 22,
                        padding: '0 8px', borderRadius: 4, fontSize: 12, fontWeight: 500,
                        backgroundColor: score.bg, color: '#2e2a41',
                    }}>
                        {score.label}
                    </span>
                    <span style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        width: 22, height: 22, borderRadius: 4, fontSize: 11, fontWeight: 600,
                        backgroundColor: '#f4f2ff', color: '#7b61ff',
                    }}>
                        {account.tier}
                    </span>
                    <span style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        minWidth: 22, height: 22, padding: '0 4px', borderRadius: 4,
                        fontSize: 11, fontWeight: 600,
                        backgroundColor: '#f4f2ff', color: '#2e2a41',
                    }}>
                        {account.composite}
                    </span>
                </div>
                <button
                    type="button"
                    onClick={handleCopy}
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: 4, borderRadius: 4, display: 'flex',
                        color: copied ? '#41dbb6' : '#7e7c8b',
                        transition: 'color 120ms',
                    }}
                >
                    <Icon name={copied ? 'check' : 'content_copy'} size={16} />
                </button>
            </div>
            <p style={{ fontSize: 13, lineHeight: '20px', color: '#2e2a41', margin: 0 }}>
                {account.thesis}
            </p>
        </div>
    )
}

function TargetAccountsTable({ accounts }: { accounts: TargetAccountRow[] }) {
    const BORDER = TABLE_BORDER
    return (
        <div style={{ backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden' }}>
            <div style={{ display: 'flex', borderBottom: BORDER }}>
                <div style={{ width: 280, flexShrink: 0, padding: '14px 20px 14px 0' }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#2e2a41' }}>Company</span>
                </div>
                <div style={{ flex: '1 1 0', padding: '14px 20px 14px 20px' }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#2e2a41' }}>Signals</span>
                </div>
            </div>
            {accounts.map(account => (
                <div key={account.rank} style={{ display: 'flex', borderBottom: BORDER, minHeight: 100 }}>
                    <div style={{ width: 280, flexShrink: 0, padding: '16px 20px 16px 0', display: 'flex', gap: 12, borderRight: BORDER }}>
                        <Avatar type="company" initials={account.initials} size="md" />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                            <span style={{ fontSize: 15, fontWeight: 600, color: '#2e2a41', lineHeight: '20px' }}>{account.name}</span>
                            <span style={{ fontSize: 12, color: '#7b61ff', lineHeight: '16px' }}>{account.tag}</span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 4 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <span style={{ color: '#7e7c8b', display: 'flex' }}><Icon name="business" size={14} /></span>
                                    <span style={{ fontSize: 12, color: '#7e7c8b' }}>{account.vertical}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <span style={{ color: '#7e7c8b', display: 'flex' }}><Icon name="group" size={14} /></span>
                                    <span style={{ fontSize: 12, color: '#7e7c8b' }}>{account.employees}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <CircleFlag code={account.hqCountryCode} size="xs" />
                                    <span style={{ fontSize: 12, color: '#7e7c8b' }}>{account.hq}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style={{ flex: '1 1 0', minWidth: 0 }}>
                        <AccountSignalCell account={account} />
                    </div>
                </div>
            ))}
        </div>
    )
}

function MessageCard({ msg }: { msg: OutreachMessage }) {
    const [copied, setCopied] = useState(false)

    function handleCopy() {
        navigator.clipboard.writeText(msg.text).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
    }

    return (
        <div style={{
            backgroundColor: '#fbfaff', borderRadius: 8, border: '1px solid #e9e5ff',
            padding: 16, display: 'flex', flexDirection: 'column', gap: 12,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, fontWeight: 500, color: '#7e7c8b' }}>
                    Message {String(msg.number).padStart(2, '0')} of {String(msg.total).padStart(2, '0')}
                </span>
                <button
                    type="button"
                    onClick={handleCopy}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 4,
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontSize: 12, color: copied ? '#41dbb6' : '#7b61ff',
                        fontFamily: '"Google Sans Flex", sans-serif',
                        padding: '4px 8px', borderRadius: 4,
                    }}
                >
                    <Icon name={copied ? 'check' : 'content_copy'} size={14} />
                    {copied ? 'Copied' : 'Copy'}
                </button>
            </div>
            <p style={{ fontSize: 14, lineHeight: '22px', color: '#2e2a41', margin: 0 }}>{msg.text}</p>
            <span style={{ fontSize: 11, color: '#7e7c8b' }}>{msg.charCount} / {msg.charLimit} chars</span>
        </div>
    )
}

function CadenceGroup({ cadence }: { cadence: OutreachCadence }) {
    const roleBg = cadence.role === 'Champion' ? 'rgba(65,219,182,0.1)'
        : cadence.role === 'Decision-Maker' ? 'rgba(255,206,111,0.1)' : '#f4f2ff'
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#2e2a41' }}>{cadence.account}</span>
                <span style={{ fontSize: 13, color: '#7e7c8b' }}>→</span>
                <span style={{ fontSize: 13, color: '#2e2a41' }}>{cadence.recipient}</span>
                <span style={{
                    display: 'inline-flex', alignItems: 'center', height: 20,
                    padding: '0 6px', borderRadius: 4, fontSize: 11,
                    backgroundColor: roleBg, color: '#2e2a41',
                }}>
                    {cadence.role}
                </span>
            </div>
            {cadence.messages.map(msg => <MessageCard key={msg.number} msg={msg} />)}
        </div>
    )
}

function OutreachCadencesContent({ cadences }: { cadences: OutreachCadence[] }) {
    const [activeAccount, setActiveAccount] = useState<string>('all')
    const accounts = [...new Set(cadences.map(c => c.account))]
    const filtered = activeAccount === 'all' ? cadences : cadences.filter(c => c.account === activeAccount)

    const tabStyle = (active: boolean): React.CSSProperties => ({
        padding: '8px 12px', fontSize: 13, fontWeight: active ? 500 : 400,
        color: active ? '#7b61ff' : '#7e7c8b',
        borderBottom: active ? '2px solid #7b61ff' : '2px solid transparent',
        background: 'none', border: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none',
        cursor: 'pointer', fontFamily: '"Google Sans Flex", sans-serif',
    })

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #e9e5ff' }}>
                <button type="button" style={tabStyle(activeAccount === 'all')} onClick={() => setActiveAccount('all')}>All ({cadences.length})</button>
                {accounts.map(name => (
                    <button key={name} type="button" style={tabStyle(activeAccount === name)} onClick={() => setActiveAccount(name)}>
                        {name} ({cadences.filter(c => c.account === name).length})
                    </button>
                ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {filtered.map(cadence => <CadenceGroup key={cadence.id} cadence={cadence} />)}
            </div>
        </div>
    )
}

function NextStepsContent({ steps }: { steps: string[] }) {
    return (
        <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {steps.map((step, i) => (
                <li key={i} style={{ fontSize: 14, lineHeight: '22px', color: '#2e2a41' }}>{step}</li>
            ))}
        </ol>
    )
}

// ─── Full section wrapper ───────────────────────────────────────────────────

function FullSection({
    section, children, sectionRef,
}: {
    section: ReportSectionDef
    children: React.ReactNode
    sectionRef: (el: HTMLDivElement | null) => void
}) {
    return (
        <div ref={sectionRef} id={`section-${section.key}`} style={{
            backgroundColor: '#ffffff', borderRadius: 8, padding: 20,
            display: 'flex', flexDirection: 'column', gap: 8,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <SectionNumber n={section.number} />
                <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '22px', color: '#2e2a41', flex: 1, fontFamily: '"Google Sans Flex", sans-serif' }}>{section.title}</span>
                <StatusBadge status={section.status} />
            </div>
            {children}
        </div>
    )
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function AccountDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const data = getAccountDetail(id)

    const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({})
    const [activeSection, setActiveSection] = useState<string>('summary')
    const [showStickyNav, setShowStickyNav] = useState(false)
    const cardsRef = useRef<HTMLDivElement | null>(null)

    const setSectionRef = useCallback((key: string) => (el: HTMLDivElement | null) => {
        sectionRefs.current[key] = el
    }, [])

    useEffect(() => {
        const scrollParent = document.querySelector('main')
        if (!scrollParent) return

        function handleScroll() {
            if (cardsRef.current) {
                const rect = cardsRef.current.getBoundingClientRect()
                setShowStickyNav(rect.bottom < 0)
            }

            const refs = sectionRefs.current
            const keys = Object.keys(refs)
            let closest = keys[0]
            let closestDist = Infinity
            for (const key of keys) {
                const el = refs[key]
                if (!el) continue
                const top = el.getBoundingClientRect().top
                const dist = Math.abs(top - 80)
                if (top <= 80 + 100 && dist < closestDist) {
                    closestDist = dist
                    closest = key
                }
            }
            if (closest) setActiveSection(closest)
        }

        scrollParent.addEventListener('scroll', handleScroll, { passive: true })
        return () => scrollParent.removeEventListener('scroll', handleScroll)
    }, [data])

    if (!data) {
        return (
            <div style={{ padding: 32, fontFamily: '"Google Sans Flex", sans-serif', color: '#2e2a41' }}>
                Account not found.
            </div>
        )
    }

    const { meta, sections, industries, targetAccounts, cadences, nextSteps, executiveSummary } = data

    const mainSections = sections.filter(s => s.key !== 'nextsteps')

    function scrollToSection(key: string) {
        const el = sectionRefs.current[key]
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    function getSectionContent(key: string) {
        switch (key) {
            case 'summary':    return <ExecutiveSummaryContent paragraphs={executiveSummary} />
            case 'product':    return <p style={{ fontSize: 14, lineHeight: '22px', color: '#2e2a41', margin: 0 }}>{sections.find(s => s.key === 'product')?.oneLiner}</p>
            case 'geography':  return <GeographyContent />
            case 'segment':    return <p style={{ fontSize: 14, lineHeight: '22px', color: '#2e2a41', margin: 0 }}>{sections.find(s => s.key === 'segment')?.oneLiner}</p>
            case 'industries': return <IndustryTable rows={industries} />
            case 'icp':        return <p style={{ fontSize: 14, lineHeight: '22px', color: '#2e2a41', margin: 0 }}>{sections.find(s => s.key === 'icp')?.oneLiner}</p>
            case 'accounts':   return <TargetAccountsTable accounts={targetAccounts} />
            case 'cadences':   return <OutreachCadencesContent cadences={cadences} />
            case 'nextsteps':  return <NextStepsContent steps={nextSteps} />
            default:           return null
        }
    }

    const NAV_TAB_LABELS: Record<string, string> = {
        summary: 'Summary',
        product: 'Product & Competitive',
        geography: 'Geography',
        segment: 'Segment',
        industries: 'Industry targets',
        icp: 'ICP',
        accounts: 'Accounts & Signals',
        cadences: 'Outreach',
    }

    const navPillStyle = (active: boolean): React.CSSProperties => ({
        display: 'inline-flex', alignItems: 'center', gap: 4,
        padding: '8px 12px', fontSize: 14, fontWeight: 500, lineHeight: '19px',
        color: active ? '#ffffff' : '#2e2a41',
        backgroundColor: active ? '#2e2a41' : 'transparent',
        borderRadius: 8, border: 'none', height: 36, boxSizing: 'border-box',
        cursor: 'pointer', fontFamily: '"Google Sans Flex", sans-serif',
        whiteSpace: 'nowrap', transition: 'all 120ms',
    })

    return (
        <div style={{
            paddingTop: 'var(--spacing-xxxl)',
            paddingRight: 'var(--spacing-xxxl)',
            paddingBottom: 'var(--spacing-xxxl)',
            paddingLeft: 'var(--spacing-m)',
            display: 'flex', flexDirection: 'column', gap: 12,
            fontFamily: '"Google Sans Flex", sans-serif',
            minHeight: '100%',
        }}>
            {/* ── Header ── */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button
                            type="button"
                            onClick={() => router.push('/automation/accounts')}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#2e2a41', display: 'inline-flex' }}
                        >
                            <Icon name="arrow_back" size={20} />
                        </button>
                        <Avatar type="company" initials={meta.initials} size="md" />
                        <h1 style={{
                            fontSize: 26, fontWeight: 500,
                            lineHeight: '32px', color: '#2e2a41', margin: 0,
                            fontFamily: '"Google Sans Flex", sans-serif',
                        }}>
                            {meta.companyName}
                        </h1>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', height: 26,
                            padding: '0 10px', borderRadius: 6, fontSize: 13, lineHeight: '20px',
                            fontWeight: 400, color: '#7e7c8b',
                            fontFamily: '"Google Sans Flex", sans-serif',
                            backgroundColor: '#f4f2ff',
                        }}>
                            Date: {meta.date}
                        </span>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', height: 26,
                            padding: '0 10px', borderRadius: 6, fontSize: 13, lineHeight: '20px',
                            fontWeight: 400, color: '#7e7c8b',
                            fontFamily: '"Google Sans Flex", sans-serif',
                            backgroundColor: '#f4f2ff',
                        }}>
                            Version: v{meta.version}
                        </span>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', height: 26,
                            padding: '0 10px', borderRadius: 6, fontSize: 13, lineHeight: '20px',
                            fontWeight: 400, color: '#7e7c8b',
                            fontFamily: '"Google Sans Flex", sans-serif',
                            backgroundColor: '#f4f2ff',
                        }}>
                            Uploaded deck: {meta.companyName.toLowerCase()}.pdf
                        </span>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <Button variant="secondary" size="sm" onClick={() => console.log('export')}>
                        <Icon name="open_in_new" size={16} />
                        Export
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => console.log('regenerate')}>
                        <Icon name="auto_mode" size={16} />
                        Regenerate
                    </Button>
                    <Button variant="primary" size="sm" onClick={() => console.log('launch campaign')}>
                        <Icon name="mail" size={16} />
                        Launch campaign
                    </Button>
                </div>
            </div>

            {/* ── Cards grid (2 col) + Next Steps (third column, not sticky) ── */}
            <div ref={cardsRef} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{
                    flex: 1, minWidth: 0,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 12,
                }}>
                    <div onClick={() => scrollToSection('summary')} style={{ cursor: 'pointer' }}><ExecSummaryCard meta={meta} summary={executiveSummary} /></div>
                    <div onClick={() => scrollToSection('product')} style={{ cursor: 'pointer' }}><ProductCard /></div>
                    <div onClick={() => scrollToSection('geography')} style={{ cursor: 'pointer' }}><GeographyCard /></div>
                    <div onClick={() => scrollToSection('segment')} style={{ cursor: 'pointer' }}><SegmentCard /></div>
                    <div onClick={() => scrollToSection('industries')} style={{ cursor: 'pointer' }}><IndustryTargetsCard industries={industries} /></div>
                    <div onClick={() => scrollToSection('icp')} style={{ cursor: 'pointer' }}><ICPMapCard /></div>
                    <div onClick={() => scrollToSection('accounts')} style={{ cursor: 'pointer' }}><TargetAccountsSignalsCard accounts={targetAccounts} /></div>
                    <div onClick={() => scrollToSection('cadences')} style={{ cursor: 'pointer' }}><OutreachCadencesCard cadences={cadences} /></div>
                </div>
                <div style={{ width: 384, flexShrink: 0 }}>
                    <NextStepsPanel steps={nextSteps} />
                </div>
            </div>

            {/* ── Sticky section nav (scroll-nav from Figma) ── */}
            <div style={{
                position: 'sticky', top: 0, zIndex: 20,
                backgroundColor: '#ffffff',
                boxShadow: showStickyNav ? '0px 16px 28px rgba(46,30,126,0.12)' : 'none',
                marginLeft: 'calc(-1 * var(--spacing-m))',
                marginRight: 'calc(-1 * var(--spacing-xxxl))',
                paddingLeft: 24,
                paddingRight: 24,
                display: 'flex', alignItems: 'center', gap: 8,
                height: 70,
                overflowX: 'auto',
                opacity: showStickyNav ? 1 : 0,
                pointerEvents: showStickyNav ? 'auto' : 'none',
                transition: 'opacity 150ms',
            }}>
                {/* Company avatar + name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, marginRight: 12 }}>
                    <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        backgroundColor: '#2e2a41',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#ffffff' }}>{meta.initials}</span>
                    </div>
                    <span style={{ fontSize: 18, fontWeight: 700, color: '#2e2a41', whiteSpace: 'nowrap', fontFamily: '"Google Sans Flex", sans-serif' }}>{meta.companyName}</span>
                </div>

                {/* Arrow up (scroll to top) */}
                <button
                    type="button"
                    style={{
                        width: 44, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        backgroundColor: '#e9e5ff', borderRadius: 8, border: 'none',
                        cursor: 'pointer', flexShrink: 0,
                    }}
                    onClick={() => {
                        const scrollParent = document.querySelector('main')
                        scrollParent?.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                >
                    <span style={{ color: '#7b61ff', display: 'flex' }}><Icon name="arrow_upward" size={20} /></span>
                </button>

                {/* Section tabs */}
                {mainSections.filter(s => s.key !== 'summary').map(s => (
                    <button
                        key={s.key}
                        type="button"
                        style={navPillStyle(activeSection === s.key)}
                        onClick={() => scrollToSection(s.key)}
                        onMouseEnter={e => {
                            if (activeSection !== s.key) e.currentTarget.style.backgroundColor = '#fbfaff'
                        }}
                        onMouseLeave={e => {
                            if (activeSection !== s.key) e.currentTarget.style.backgroundColor = 'transparent'
                        }}
                    >
                        {NAV_TAB_LABELS[s.key] || s.title}
                    </button>
                ))}
            </div>

            {/* ── Full sections ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {mainSections.map(section => (
                    <FullSection
                        key={section.key}
                        section={section}
                        sectionRef={setSectionRef(section.key)}
                    >
                        {getSectionContent(section.key)}
                    </FullSection>
                ))}
            </div>
        </div>
    )
}
