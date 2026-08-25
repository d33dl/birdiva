'use client'

import { useState, useRef, useEffect, useCallback, Fragment } from 'react'
import { useRouter } from 'next/navigation'
import { use } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Avatar } from '@/components/ui/Avatar'
import {
    TABLE_ROW_HEIGHT, TABLE_BORDER, TableScoreBadge,
    SectionNumber,
} from '@/components/ui/TablePrimitives'
import { CircleFlag } from '@/components/ui/CircleFlag'
import { getAccountDetail } from '@/lib/mock-data/account-detail'
import type { AccountVerdict } from '@/types/accounts'
import { BuyingSignalsSection } from '@/components/account-detail/BuyingSignalsSection'
import { AccountsSection } from '@/components/account-detail/AccountsSection'
import type {
    ReportMeta, ReportSectionDef, IndustryRow, IndustryData, TargetAccountRow,
    OutreachCadence, OutreachMessage,
    PropertyRow, CompetitorRow, ProductCompetitiveData,
    GeoClusterRow, GeographyData,
    BuyingSignalsData, AccountsSectionData,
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
            <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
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
                minWidth: 0, overflow: 'hidden',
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

function ExecSummaryCard({ meta, summary, onClick }: { meta: ReportMeta; summary: string[]; onClick?: () => void }) {
    return (
        <CardShell number="0" title="Exec summary" onClick={onClick}>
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

function ProductCard({ onClick }: { onClick?: () => void }) {
    return (
        <CardShell number="1" title="Product & Competitive" onClick={onClick}>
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

function GeographyCard({ geo, onClick }: { geo: GeographyData; onClick?: () => void }) {
    return (
        <CardShell number="2" title="Geography" onClick={onClick}>
            <CardRow label="Markets:">
                <ValueNumber>{geo.marketCount}</ValueNumber>
            </CardRow>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {geo.clusters.map(c => (
                    <ValueTag key={c.priority}>{c.cluster}</ValueTag>
                ))}
            </div>
        </CardShell>
    )
}

function SegmentCard({ onClick }: { onClick?: () => void }) {
    return (
        <CardShell number="3" title="Segment" onClick={onClick}>
            <CardRow label="Revenue:">
                <ValueTag>€8-25B</ValueTag>
            </CardRow>
            <CardRow label="HQ location:">
                <ValueTag>EU + India</ValueTag>
            </CardRow>
        </CardShell>
    )
}

function IndustryTargetsCard({ industries, onClick }: { industries: IndustryData; onClick?: () => void }) {
    const selectedCount = industries.rows.filter(r => r.verdict === 'Selected').length
    const cutCount = industries.rows.length - selectedCount
    return (
        <CardShell number="4" title="Industry targets" onClick={onClick}>
            <CardRow label="Selected:">
                <ValueNumber>{selectedCount}</ValueNumber>
            </CardRow>
            <CardRow label="Cut:">
                <ValueNumber>{cutCount}</ValueNumber>
            </CardRow>
        </CardShell>
    )
}

const ICP_SUMMARY = {
    primaryPersona: { icon: 'shield_person', text: 'IT Director / CIO / Head of IT (economic buyer and usually champion in one person)' },
    committeeSize: '3 people in a 100–1,000-employee firm',
    departments: [
        { icon: 'dns', name: 'IT/Infrastructure (owner)' },
        { icon: 'policy', name: 'Compliance/DPO (influencer-blocker)' },
        { icon: 'apartment', name: 'General Management (signer)' },
        { icon: 'precision_manufacturing', name: 'Operations/OT (site-level influencer in manufacturing/utilities)' },
        { icon: 'local_shipping', name: 'Transport & logistics' },
    ],
    fastestEntry: 'A newly hired or incoming security officer (ISB, SZBI plenipotentiary, security engineer) building an ISMS from zero',
    fastestEntrySources: [1, 11],
}

const ICP_DEPARTMENTS_TABLE = [
    { icon: 'dns',                     department: 'IT / Infrastructure',                      fn: 'Runs everything from AD to firewalls with 1–5 people',                          problem: 'Log collection/retention is manual or absent; audits eat weeks; incidents unreconstructable',         kpis: 'Uptime, ticket backlog, audit findings',                       valueProp: '"Evidence produced automatically; no agents, no new headcount"' },
    { icon: 'policy',                  department: 'Compliance / DPO / QHSE',                  fn: 'Owns ISO 27001, GDPR, CyFun/ACN/KRITIS files',                                 problem: 'Cannot prove log integrity or access history to auditors',                                           kpis: 'Audit pass rate, findings closed, certification dates',        valueProp: '"Control-by-control signed evidence mapped to your framework"' },
    { icon: 'apartment',               department: 'General Management / Vorstand / DG',       fn: 'Signs risk measures: now with personal liability under NIS2 [3]',                problem: 'Fines and personal responsibility for unapproved cyber-risk management',                             kpis: 'Fine avoidance, insurance terms, certification wins',          valueProp: '"Fixed small cost closes a board-level liability"' },
    { icon: 'precision_manufacturing', department: 'Operations / OT (plants, depots)',          fn: 'Production continuity',                                                         problem: 'Post-incident forensics gap; OEM/customer supply-chain audits',                                      kpis: 'OEE, delivery reliability, customer audit results',            valueProp: '"Agentless: nothing installed on production systems"' },
]

const ICP_PERSONAS_TABLE = [
    { icon: 'shield_person',        persona: 'IT Director / CIO',                                          responsibilities: 'Whole IT estate, vendor budget',                     directKpis: 'Uptime, audit findings, project delivery',       pain: 'NIS2 evidence work lands on a team of 3',                                                       buyingRole: 'Economic Buyer + Champion',     valueProp: 'Audit answers from one console at device-level pricing' },
    { icon: 'admin_panel_settings', persona: 'IT Security Officer / ISB / SZBI lead (often brand-new role)', responsibilities: 'Build ISMS, incident register, report to management', directKpis: 'ISMS milestones, incident reporting SLAs',       pain: 'Registers exist on paper; logs are scattered and unsigned',                                      buyingRole: 'Champion',                      valueProp: 'The evidence layer their ISMS needs on day one [1] [11]' },
    { icon: 'terminal',             persona: 'Sysadmin / Sistemista',                                      responsibilities: 'AD, network, firewall, backups',                     directKpis: 'Ticket SLAs',                                   pain: 'Log exports by hand per audit request',                                                          buyingRole: 'Influencer / user',             valueProp: 'Searchable signed logs in minutes, not export marathons' },
    { icon: 'gavel',                persona: 'DPO / Compliance / QHSE Manager',                            responsibilities: 'GDPR, ISO/CyFun/ACN files, audits',                  directKpis: 'Findings, certification dates',                  pain: 'Cannot evidence access control or retention',                                                    buyingRole: 'Influencer, potential Blocker', valueProp: 'Framework-mapped evidence documents, no vendor pitch' },
    { icon: 'account_balance',      persona: 'MD / Vorstand / Direttore Generale',                         responsibilities: 'Legal responsibility, budget sign-off',               directKpis: 'Fines avoided, insurance, certifications',       pain: 'Cannot evidence access. Personal liability under NIS2 national laws control or retention',       buyingRole: 'Decision-Maker',                valueProp: 'Liability closed for a fixed, small line item' },
    { icon: 'factory',              persona: 'Plant / OT Manager',                                         responsibilities: 'Production sites',                                   directKpis: 'OEE, delivery',                                  pain: 'Fears agents on production machines',                                                            buyingRole: 'Influencer (warm-intro only)',  valueProp: 'Agentless collection, zero production risk' },
]

const ICP_FOOTER = {
    buyingCommittee: 'Economic Buyer = IT Director (or MD where IT reports to finance) · Champion = IT Director or new security hire · Evaluator = sysadmin · Technical Approver = IT Director · Blocker to neutralize = DPO/QHSE · Executive Sponsor = MD/Vorstand (only needed above €25K).',
    languageRegister: 'WORKS: audit-ready, evidence, retention, agentless, fixed cost per device, ISMS, incident register, KRITIS/ACN/CyFun/S46 (use the buyer\'s national vocabulary), Garanzia A45 provision (IT). AVOIDS: "digital transformation", "next-gen SOC", "AI-powered" as a lead, "$/GB ingest" talk. POISONS: "rip and replace", implying their team failed during a breach, sales language to compliance officers, em-dash-any-styled templates.',
}

function ICPContent({ oneLiner }: { oneLiner: string }) {
    const HEADER: React.CSSProperties = {
        fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500,
        lineHeight: 'var(--text-caption-lg-lh)', padding: '0 20px',
    }
    const CELL: React.CSSProperties = {
        fontSize: 'var(--text-body-content-size)', color: '#2e2a41',
        lineHeight: 'var(--text-body-content-lh)', padding: '18px 20px',
    }
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#7e7c8b', margin: 0 }}>
                {oneLiner}
            </p>

            {/* ── Summary property table ── */}
            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff', backgroundColor: '#ffffff' }}>
                {/* Primary persona */}
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', minHeight: 56 }}>
                    <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', borderRight: '1px solid #F4F2FF', backgroundColor: '#fbfaff' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>Primary persona</span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ color: '#7b61ff', display: 'flex' }}><Icon name={ICP_SUMMARY.primaryPersona.icon} size={20} /></span>
                        <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>{ICP_SUMMARY.primaryPersona.text}</span>
                    </div>
                </div>
                {/* Committee size */}
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', minHeight: 56 }}>
                    <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', borderRight: '1px solid #F4F2FF', backgroundColor: '#fbfaff' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>Committee size</span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px' }}>
                        <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>{ICP_SUMMARY.committeeSize}</span>
                    </div>
                </div>
                {/* Departments impacted */}
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', minHeight: 56 }}>
                    <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', borderRight: '1px solid #F4F2FF', backgroundColor: '#fbfaff' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>Departments impacted</span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {ICP_SUMMARY.departments.map(d => (
                            <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ color: '#7b61ff', display: 'flex' }}><Icon name={d.icon} size={20} /></span>
                                <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)', fontWeight: 500 }}>{d.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Fastest entry point */}
                <div style={{ display: 'flex', minHeight: 56 }}>
                    <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', borderRight: '1px solid #F4F2FF', backgroundColor: '#fbfaff' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>Fastest entry point</span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px' }}>
                        <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                            {ICP_SUMMARY.fastestEntry}
                            {ICP_SUMMARY.fastestEntrySources.map(s => <span key={s} style={{ marginLeft: 4 }}><SourceBadge n={s} /></span>)}
                        </span>
                    </div>
                </div>
            </div>

            {/* ── Departments table ── */}
            <span style={{ fontSize: 'var(--text-body-default-size)', fontWeight: 600, color: '#2e2a41', lineHeight: 'var(--text-body-default-lh)' }}>Departments</span>
            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff', backgroundColor: '#ffffff' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', backgroundColor: '#fbfaff', height: 56, alignItems: 'center' }}>
                    <span style={{ ...HEADER, width: 200, flexShrink: 0 }}>Department</span>
                    <span style={{ ...HEADER, flex: 1 }}>Function</span>
                    <span style={{ ...HEADER, flex: 1 }}>How the problem lands</span>
                    <span style={{ ...HEADER, flex: 1 }}>Top KPIs</span>
                    <span style={{ ...HEADER, flex: 1 }}>Value prop framing</span>
                </div>
                {ICP_DEPARTMENTS_TABLE.map((row, i) => (
                    <div key={row.department} style={{
                        display: 'flex', borderBottom: i < ICP_DEPARTMENTS_TABLE.length - 1 ? '1px solid #F4F2FF' : 'none',
                        minHeight: 56, alignItems: 'flex-start',
                    }}>
                        <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                            <span style={{ color: '#7b61ff', display: 'flex', flexShrink: 0, marginTop: 1 }}><Icon name={row.icon} size={20} /></span>
                            <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)', fontWeight: 500 }}>{row.department}</span>
                        </div>
                        <span style={{ ...CELL, flex: 1 }}>{renderWithSources(row.fn)}</span>
                        <span style={{ ...CELL, flex: 1 }}>{row.problem}</span>
                        <span style={{ ...CELL, flex: 1 }}>{row.kpis}</span>
                        <span style={{ ...CELL, flex: 1, fontStyle: 'italic' }}>{row.valueProp}</span>
                    </div>
                ))}
            </div>

            {/* ── Personas table ── */}
            <span style={{ fontSize: 'var(--text-body-default-size)', fontWeight: 600, color: '#2e2a41', lineHeight: 'var(--text-body-default-lh)' }}>Personas</span>
            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff', backgroundColor: '#ffffff' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', backgroundColor: '#fbfaff', height: 56, alignItems: 'center' }}>
                    <span style={{ ...HEADER, width: 200, flexShrink: 0 }}>Persona</span>
                    <span style={{ ...HEADER, flex: 1 }}>Responsibilities</span>
                    <span style={{ ...HEADER, flex: 1 }}>Direct KPIs</span>
                    <span style={{ ...HEADER, flex: 1 }}>Pain</span>
                    <span style={{ ...HEADER, flex: 1 }}>Buying role</span>
                    <span style={{ ...HEADER, flex: 1 }}>Tailored value prop</span>
                </div>
                {ICP_PERSONAS_TABLE.map((row, i) => (
                    <div key={row.persona} style={{
                        display: 'flex', borderBottom: i < ICP_PERSONAS_TABLE.length - 1 ? '1px solid #F4F2FF' : 'none',
                        minHeight: 56, alignItems: 'flex-start',
                    }}>
                        <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                            <span style={{ color: '#7b61ff', display: 'flex', flexShrink: 0, marginTop: 1 }}><Icon name={row.icon} size={20} /></span>
                            <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)', fontWeight: 500 }}>{row.persona}</span>
                        </div>
                        <span style={{ ...CELL, flex: 1 }}>{row.responsibilities}</span>
                        <span style={{ ...CELL, flex: 1 }}>{row.directKpis}</span>
                        <span style={{ ...CELL, flex: 1 }}>{renderWithSources(row.pain)}</span>
                        <span style={{ ...CELL, flex: 1 }}>{row.buyingRole}</span>
                        <span style={{ ...CELL, flex: 1 }}>{renderWithSources(row.valueProp)}</span>
                    </div>
                ))}
            </div>

            {/* ── Footer blocks ── */}
            <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ flex: 1, backgroundColor: '#fbfaff', borderRadius: 8, padding: 16 }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)', display: 'block', marginBottom: 4 }}>Buying committee per deal:</span>
                    <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>{ICP_FOOTER.buyingCommittee}</span>
                </div>
                <div style={{ flex: 1, backgroundColor: '#fbfaff', borderRadius: 8, padding: 16 }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)', display: 'block', marginBottom: 4 }}>Persona language register (used in §8):</span>
                    <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>{ICP_FOOTER.languageRegister}</span>
                </div>
            </div>
        </div>
    )
}

function ICPMapCard({ onClick }: { onClick?: () => void }) {
    return (
        <CardShell number="5" title="ICP Map" onClick={onClick}>
            <CardRow label="Departments:">
                <ValueNumber>{ICP_SUMMARY.departments.length}</ValueNumber>
            </CardRow>
            <CardRow label="Personas:">
                <ValueNumber>{ICP_PERSONAS_TABLE.length}</ValueNumber>
            </CardRow>
        </CardShell>
    )
}

function BuyingSignalsCard({ signalCount, onClick }: { signalCount: number; onClick?: () => void }) {
    return (
        <CardShell number="6" title="Buying signals" onClick={onClick}>
            <CardRow label="Signals tracked:">
                <ValueNumber>{signalCount}</ValueNumber>
            </CardRow>
        </CardShell>
    )
}

function AccountsSectionCard({ stats, onClick }: { stats: { researched: number; tier1: number; tier2: number }; onClick?: () => void }) {
    return (
        <CardShell number="7" title="Accounts" onClick={onClick}>
            <CardRow label="Researched:">
                <ValueNumber>{stats.researched}</ValueNumber>
            </CardRow>
            <CardRow label="Tier 1:">
                <ValueNumber>{stats.tier1}</ValueNumber>
            </CardRow>
            <CardRow label="Tier 2:">
                <ValueNumber>{stats.tier2}</ValueNumber>
            </CardRow>
        </CardShell>
    )
}

function OutreachCadencesCard({ cadences, onClick }: { cadences: OutreachCadence[]; onClick?: () => void }) {
    const msgCount = cadences.reduce((s, c) => s + c.messages.length, 0)
    return (
        <CardShell number="8" title="Outreach cadences" onClick={onClick}>
            <CardRow label="Cadences:">
                <ValueNumber>{cadences.length}</ValueNumber>
            </CardRow>
            <CardRow label="Messages:">
                <ValueNumber>{msgCount}</ValueNumber>
            </CardRow>
        </CardShell>
    )
}

// ─── Full section content components ─────────────────────────────────────────

function ExecutiveSummaryContent({ headline, paragraphs }: { headline: string; paragraphs: string[] }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
                backgroundColor: '#fbfaff', borderRadius: 8, padding: '12px 16px',
                borderLeft: '3px solid #7b61ff',
            }}>
                <span style={{ fontSize: 12, color: '#7e7c8b', fontWeight: 500, lineHeight: '16px' }}>At a glance</span>
                <p style={{ fontSize: 16, fontWeight: 700, lineHeight: '24px', color: '#2e2a41', margin: '4px 0 0' }}>
                    {headline}
                </p>
            </div>
            {paragraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#2e2a41', margin: 0 }}>
                    {p}
                </p>
            ))}
        </div>
    )
}

// ─── Geography section (Figma layout) ───────────────────────────────────────

function GeoWatchlistRow({ countries, trailingText, sources }: {
    countries: { code: string; name: string }[]
    trailingText: string
    sources?: number[]
}) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                {countries.map(c => (
                    <span key={c.code} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginRight: 4 }}>
                        <CircleFlag code={c.code} size="sm" />
                        <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>{c.name}</span>
                    </span>
                ))}
                <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>{trailingText}</span>
            </div>
            {sources && (
                <div style={{ display: 'flex', gap: 4 }}>
                    <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>lag</span>
                    {sources.map(s => <SourceBadge key={s} n={s} />)}
                </div>
            )}
        </div>
    )
}

function GeoMarketsTable({ clusters }: { clusters: GeoClusterRow[] }) {
    const COL_PRIORITY = 80
    const COL_CLUSTER = 180
    const COL_EFFORT = 180
    return (
        <div style={{
            borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff',
            backgroundColor: '#ffffff',
        }}>
            <div style={{
                display: 'flex', borderBottom: '1px solid #F4F2FF',
                backgroundColor: '#fbfaff', height: 56, alignItems: 'center',
            }}>
                <span style={{ width: COL_PRIORITY, flexShrink: 0, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Priority</span>
                <span style={{ width: COL_CLUSTER, flexShrink: 0, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Cluster</span>
                <span style={{ flex: 1, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Why now</span>
                <span style={{ flex: 1, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Dated hook</span>
                <span style={{ width: COL_EFFORT, flexShrink: 0, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Effort</span>
            </div>
            {clusters.map((row, i) => (
                <div key={row.priority} style={{
                    display: 'flex',
                    borderBottom: i < clusters.length - 1 ? '1px solid #F4F2FF' : 'none',
                    minHeight: 56, alignItems: 'flex-start',
                }}>
                    <span style={{ width: COL_PRIORITY, flexShrink: 0, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', fontWeight: 500, lineHeight: 'var(--text-body-content-lh)' }}>
                        {row.priority}
                    </span>
                    <span style={{ width: COL_CLUSTER, flexShrink: 0, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', fontWeight: 500, lineHeight: 'var(--text-body-content-lh)' }}>
                        {row.cluster}
                    </span>
                    <span style={{ flex: 1, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                        {renderWithSources(row.whyNow)}
                    </span>
                    <span style={{ flex: 1, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                        {renderWithSources(row.datedHook)}
                    </span>
                    <span style={{ width: COL_EFFORT, flexShrink: 0, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', fontWeight: 500, lineHeight: 'var(--text-body-content-lh)' }}>
                        {row.effort}
                    </span>
                </div>
            ))}
        </div>
    )
}

function GeographyContent({ geo }: { geo: GeographyData }) {
    const watchlistProp = geo.properties.find(p => p.label.startsWith('Watchlist'))
    const otherProps = geo.properties.filter(p => !p.label.startsWith('Watchlist'))
    const allProps: PropertyRow[] = watchlistProp
        ? [...otherProps, { ...watchlistProp, value: '__WATCHLIST__' }]
        : otherProps

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#7e7c8b', margin: 0 }}>
                {geo.oneLiner}
            </p>
            <SummaryPair
                leftLabel="Markets"
                leftValue={String(geo.marketCount)}
                rightLabel="Client constraint"
                rightValue={geo.clientConstraint}
            />
            <div style={{
                borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff',
                backgroundColor: '#ffffff',
            }}>
                {allProps.map((row, i) => (
                    <div key={row.label} style={{
                        display: 'flex',
                        borderBottom: i < allProps.length - 1 ? '1px solid #F4F2FF' : 'none',
                        minHeight: 56,
                    }}>
                        <div style={{
                            width: 200, flexShrink: 0, padding: '18px 20px',
                            borderRight: '1px solid #F4F2FF',
                            backgroundColor: '#fbfaff',
                        }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 400, lineHeight: 'var(--text-caption-lg-lh)' }}>
                                {row.label}
                            </span>
                        </div>
                        <div style={{ flex: 1, padding: '18px 20px' }}>
                            {row.value === '__WATCHLIST__' && watchlistProp ? (
                                <GeoWatchlistRow
                                    countries={geo.watchlistCountries}
                                    trailingText=": enter when transposition passes; the same playbook will apply with a 6–12 month"
                                    sources={watchlistProp.sources}
                                />
                            ) : (
                                <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                                    {renderWithSources(typeof row.value === 'string' ? row.value : '')}
                                    {row.sources?.map(s => (
                                        <span key={s} style={{ marginLeft: 4 }}><SourceBadge n={s} /></span>
                                    ))}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            <span style={{ fontSize: 15, fontWeight: 600, color: '#2e2a41', lineHeight: '22px' }}>
                Geographic markets, ranked by priority
            </span>
            <GeoMarketsTable clusters={geo.clusters} />
        </div>
    )
}

// ─── Industry targets table ─────────────────────────────────────────────────

function IndustryTable({ data, oneLiner }: { data: IndustryData; oneLiner: string }) {
    const HEADER_STYLE: React.CSSProperties = {
        fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500,
        lineHeight: 'var(--text-caption-lg-lh)', padding: '0 20px',
    }
    const CELL_STYLE: React.CSSProperties = {
        fontSize: 'var(--text-body-content-size)', color: '#2e2a41',
        lineHeight: 'var(--text-body-content-lh)', padding: '18px 20px',
    }
    const C_INDUSTRY:  React.CSSProperties = { flex: '3 1 0%', minWidth: 140 }
    const C_REG:       React.CSSProperties = { flex: '2 1 0%', minWidth: 80 }
    const C_COMP:      React.CSSProperties = { flex: '1.2 1 0%', minWidth: 70 }
    const C_PAIN:      React.CSSProperties = { flex: '2.5 1 0%', minWidth: 100 }
    const C_BUDGET:    React.CSSProperties = { flex: '1 1 0%', minWidth: 60 }
    const C_TECH:      React.CSSProperties = { flex: '1.2 1 0%', minWidth: 60 }
    const C_GROWTH:    React.CSSProperties = { flex: '1 1 0%', minWidth: 50 }
    const C_VERDICT:   React.CSSProperties = { flex: '2.5 1 0%', minWidth: 80 }
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#7e7c8b', margin: 0 }}>
                {oneLiner}
            </p>

            {/* ── Summary property table (label column highlighted) ── */}
            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff', backgroundColor: '#ffffff' }}>
                {/* Selected row */}
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', minHeight: 56 }}>
                    <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', borderRight: '1px solid #F4F2FF', backgroundColor: '#fbfaff' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>Selected</span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {data.selected.map(s => (
                            <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ color: '#7b61ff', display: 'flex' }}><Icon name={s.icon} size={20} /></span>
                                <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)', fontWeight: 500 }}>{s.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Selection basis row */}
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', minHeight: 56 }}>
                    <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', borderRight: '1px solid #F4F2FF', backgroundColor: '#fbfaff' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>Selection basis</span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px' }}>
                        <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                            {data.selectionBasis}
                            {data.selectionBasisSources.map(s => <span key={s} style={{ marginLeft: 4 }}><SourceBadge n={s} /></span>)}
                        </span>
                    </div>
                </div>
                {/* Strongest external driver row */}
                <div style={{ display: 'flex', minHeight: 56 }}>
                    <div style={{ width: 200, flexShrink: 0, padding: '18px 20px', borderRight: '1px solid #F4F2FF', backgroundColor: '#fbfaff' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>Strongest external driver</span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px' }}>
                        <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                            {data.strongestDriver}
                            {data.strongestDriverSources.map(s => <span key={s} style={{ marginLeft: 4 }}><SourceBadge n={s} /></span>)}
                        </span>
                    </div>
                </div>
            </div>

            {/* ── Full ranked table (header row highlighted) ── */}
            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff', backgroundColor: '#ffffff' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid #F4F2FF', backgroundColor: '#fbfaff', height: 56, alignItems: 'center' }}>
                    <span style={{ ...HEADER_STYLE, ...C_INDUSTRY }}>Candidate industry</span>
                    <span style={{ ...HEADER_STYLE, ...C_REG }}>Regulatory</span>
                    <span style={{ ...HEADER_STYLE, ...C_COMP }}>Competitive</span>
                    <span style={{ ...HEADER_STYLE, ...C_PAIN }}>Operational pain</span>
                    <span style={{ ...HEADER_STYLE, ...C_BUDGET }}>Budget</span>
                    <span style={{ ...HEADER_STYLE, ...C_TECH }}>Tech maturity</span>
                    <span style={{ ...HEADER_STYLE, ...C_GROWTH }}>Growth</span>
                    <span style={{ ...HEADER_STYLE, ...C_VERDICT }}>Verdict</span>
                </div>
                {(() => {
                    const selected = data.rows.filter(r => !r.verdict.startsWith('Cut'))
                    const cut = data.rows.filter(r => r.verdict.startsWith('Cut'))
                    const allGrouped = [...selected, ...cut]

                    return allGrouped.map((row, i) => {
                        const isCut = row.verdict.startsWith('Cut')
                        const showDivider = i === selected.length && cut.length > 0
                        return (
                            <Fragment key={row.vertical}>
                                {showDivider && (
                                    <div style={{
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        height: 36, padding: '0 20px',
                                        backgroundColor: '#fbfaff', borderBottom: '1px solid #F4F2FF',
                                    }}>
                                        <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500 }}>Cut</span>
                                        <span style={{ fontSize: 'var(--text-caption-md-size)', color: '#7e7c8b' }}>{cut.length} verticals</span>
                                    </div>
                                )}
                                <div style={{
                                    display: 'flex', borderBottom: i < allGrouped.length - 1 ? '1px solid #F4F2FF' : 'none',
                                    minHeight: 56, alignItems: 'flex-start',
                                }}>
                                    <div style={{ ...C_INDUSTRY, padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                                        <span style={{ color: isCut ? '#c7bfe9' : '#7b61ff', display: 'flex', flexShrink: 0, marginTop: 1 }}><Icon name={row.icon} size={20} /></span>
                                        <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)', fontWeight: 500 }}>{row.vertical}</span>
                                    </div>
                                    <span style={{ ...CELL_STYLE, ...C_REG }}>{renderWithSources(row.regulatory)}</span>
                                    <span style={{ ...CELL_STYLE, ...C_COMP }}>{row.competitive}</span>
                                    <span style={{ ...CELL_STYLE, ...C_PAIN }}>{renderWithSources(row.operationalPain)}</span>
                                    <span style={{ ...CELL_STYLE, ...C_BUDGET }}>{row.budget}</span>
                                    <span style={{ ...CELL_STYLE, ...C_TECH }}>{row.techMaturity}</span>
                                    <span style={{ ...CELL_STYLE, ...C_GROWTH }}>{row.growth}</span>
                                    <span style={{ ...CELL_STYLE, ...C_VERDICT, fontWeight: isCut ? 400 : 500, color: isCut ? '#7e7c8b' : '#2e2a41' }}>{row.verdict}</span>
                                </div>
                            </Fragment>
                        )
                    })
                })()}
            </div>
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
            <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#2e2a41', margin: 0 }}>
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
            <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#2e2a41', margin: 0 }}>{msg.text}</p>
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
                <li key={i} style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#2e2a41' }}>{step}</li>
            ))}
        </ol>
    )
}

// ─── Property table (Figma two-column layout) ─────────────────────────────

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

function PropertyTable({ rows }: { rows: PropertyRow[] }) {
    return (
        <div style={{
            borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff',
            backgroundColor: '#ffffff',
        }}>
            {rows.map((row, i) => (
                <div key={row.label} style={{
                    display: 'flex',
                    borderBottom: i < rows.length - 1 ? '1px solid #F4F2FF' : 'none',
                    minHeight: 56,
                }}>
                    <div style={{
                        width: 200, flexShrink: 0, padding: '18px 20px',
                        borderRight: '1px solid #F4F2FF',
                        backgroundColor: '#fbfaff',
                    }}>
                        <span style={{
                            fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 400,
                            lineHeight: 'var(--text-caption-lg-lh)', whiteSpace: 'pre-line',
                        }}>
                            {row.label}
                        </span>
                    </div>
                    <div style={{ flex: 1, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {Array.isArray(row.value) ? (
                            row.value.map((line, j) => (
                                <span key={j} style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                                    {renderWithSources(line)}
                                </span>
                            ))
                        ) : (
                            <span style={{ fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                                {renderWithSources(row.value)}
                                {row.sources?.map(s => (
                                    <span key={s} style={{ marginLeft: 4 }}><SourceBadge n={s} /></span>
                                ))}
                            </span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

function SummaryPair({ leftLabel, leftValue, rightLabel, rightValue }: {
    leftLabel: string; leftValue: string; rightLabel: string; rightValue: string
}) {
    const cardStyle: React.CSSProperties = {
        flex: 1, padding: '12px 16px', backgroundColor: '#fbfaff',
        borderRadius: 8, border: '1px solid #e9e5ff',
        display: 'flex', flexDirection: 'column', gap: 4,
    }
    return (
        <div style={{ display: 'flex', gap: 16 }}>
            <div style={cardStyle}>
                <span style={{ fontSize: 12, color: '#7e7c8b', fontWeight: 400 }}>{leftLabel}</span>
                <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '22px', color: '#2e2a41' }}>{leftValue}</span>
            </div>
            <div style={cardStyle}>
                <span style={{ fontSize: 12, color: '#7e7c8b', fontWeight: 400 }}>{rightLabel}</span>
                <span style={{ fontSize: 15, fontWeight: 700, lineHeight: '22px', color: '#2e2a41' }}>{rightValue}</span>
            </div>
        </div>
    )
}

function CompetitiveTable({ rows, productName }: { rows: CompetitorRow[]; productName: string }) {
    return (
        <div style={{
            borderRadius: 8, overflow: 'hidden', border: '1px solid #e9e5ff',
            backgroundColor: '#ffffff',
        }}>
            <div style={{
                display: 'flex', borderBottom: '1px solid #F4F2FF',
                backgroundColor: '#fbfaff', height: 56, alignItems: 'center',
            }}>
                <span style={{ width: 200, flexShrink: 0, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Tier</span>
                <span style={{ width: 260, flexShrink: 0, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Players</span>
                <span style={{ flex: 1, padding: '0 20px', fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', fontWeight: 500, lineHeight: 'var(--text-caption-lg-lh)' }}>Position vs {productName}</span>
            </div>
            {rows.map((row, i) => (
                <div key={row.tier} style={{
                    display: 'flex',
                    borderBottom: i < rows.length - 1 ? '1px solid #F4F2FF' : 'none',
                    minHeight: 56, alignItems: 'flex-start',
                }}>
                    <span style={{ width: 200, flexShrink: 0, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', fontWeight: 500, lineHeight: 'var(--text-body-content-lh)' }}>
                        {row.tier}
                    </span>
                    <span style={{ width: 260, flexShrink: 0, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                        {row.players}
                    </span>
                    <span style={{ flex: 1, padding: '18px 20px', fontSize: 'var(--text-body-content-size)', color: '#2e2a41', lineHeight: 'var(--text-body-content-lh)' }}>
                        {row.position}
                    </span>
                </div>
            ))}
        </div>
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
            if (cardsRef.current && scrollParent) {
                const rect = cardsRef.current.getBoundingClientRect()
                const mainRect = scrollParent.getBoundingClientRect()
                setShowStickyNav(rect.bottom < mainRect.top + 10)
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

    const { meta, sections, industries, targetAccounts, cadences, nextSteps, executiveSummary, headline, productCompetitive, segmentProperties, geography, buyingSignalsData, accountsSectionData } = data

    const mainSections = sections

    function scrollToSection(key: string) {
        const el = sectionRefs.current[key]
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    function getSectionContent(key: string) {
        switch (key) {
            case 'summary':    return <ExecutiveSummaryContent headline={headline} paragraphs={executiveSummary} />
            case 'product':    return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#7e7c8b', margin: 0 }}>{sections.find(s => s.key === 'product')?.oneLiner}</p>
                    <PropertyTable rows={productCompetitive.properties} />
                    <SummaryPair
                        leftLabel="Estimated ACV"
                        leftValue={productCompetitive.estimatedAcv}
                        rightLabel="Switching cost"
                        rightValue={productCompetitive.switchingCost}
                    />
                    <CompetitiveTable rows={productCompetitive.competitors} productName={meta.companyName} />
                </div>
            )
            case 'geography':  return <GeographyContent geo={geography} />
            case 'segment':    return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#7e7c8b', margin: 0 }}>{sections.find(s => s.key === 'segment')?.oneLiner}</p>
                    <PropertyTable rows={segmentProperties} />
                </div>
            )
            case 'industries': return <IndustryTable data={industries} oneLiner={sections.find(s => s.key === 'industries')?.oneLiner ?? ''} />
            case 'icp':        return <ICPContent oneLiner={sections.find(s => s.key === 'icp')?.oneLiner ?? ''} />
            case 'signals':    return <BuyingSignalsSection oneLiner={buyingSignalsData.oneLiner} signals={buyingSignalsData.signals} />
            case 'accounts':   return <AccountsSection data={accountsSectionData} />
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
        signals: 'Buying signals',
        accounts: 'Accounts',
        cadences: 'Outreach',
        nextsteps: 'Next steps',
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

            {/* ── Cards grid (3 col → 2 col on narrow screens) ── */}
            <div ref={cardsRef} style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: 12,
            }}>
                <ExecSummaryCard meta={meta} summary={executiveSummary} onClick={() => scrollToSection('summary')} />
                <ProductCard onClick={() => scrollToSection('product')} />
                <GeographyCard geo={geography} onClick={() => scrollToSection('geography')} />
                <SegmentCard onClick={() => scrollToSection('segment')} />
                <IndustryTargetsCard industries={industries} onClick={() => scrollToSection('industries')} />
                <ICPMapCard onClick={() => scrollToSection('icp')} />
                <BuyingSignalsCard signalCount={buyingSignalsData.signals.length} onClick={() => scrollToSection('signals')} />
                <AccountsSectionCard stats={accountsSectionData.stats} onClick={() => scrollToSection('accounts')} />
                <OutreachCadencesCard cadences={cadences} onClick={() => scrollToSection('cadences')} />
            </div>

            {/* ── Fixed full-width nav (appears on scroll, overlays everything incl. sidebar) ── */}
            <div style={{
                position: 'fixed', top: 0, left: 16, right: 16, zIndex: 100,
                backgroundColor: '#ffffff',
                borderRadius: '0 0 8px 8px',
                boxShadow: showStickyNav ? '0px 16px 28px rgba(46,30,126,0.12)' : 'none',
                paddingLeft: 24,
                paddingRight: 24,
                display: 'flex', alignItems: 'center', gap: 8,
                height: 70,
                overflowX: 'auto',
                opacity: showStickyNav ? 1 : 0,
                pointerEvents: showStickyNav ? 'auto' : 'none',
                transition: 'opacity 200ms, box-shadow 200ms',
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
