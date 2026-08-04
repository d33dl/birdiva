'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Avatar } from '@/components/ui/Avatar'
import { Icon } from '@/components/ui/Icon'
import { Tooltip } from '@/components/ui/Tooltip'
import { TABLE_ROW_HEIGHT, TABLE_BORDER, TableScoreBadge } from '@/components/ui/TablePrimitives'
import { ListItem } from '@/components/ui/Select'
import type { AccountRow, AccountVerdict, BriefStatus } from '@/types/accounts'

interface AccountTableProps {
    accounts: AccountRow[]
}

const VERDICT_STYLE: Record<AccountVerdict, { bg: string; color: string; label: string }> = {
    hunt:    { bg: 'rgba(65,219,182,0.1)',  color: '#2e2a41', label: 'Hunt' },
    warm:    { bg: 'rgba(255,206,111,0.1)', color: '#2e2a41', label: 'Warm' },
    backlog: { bg: '#f4f2ff',               color: '#7e7c8b', label: 'Backlog' },
}

function VerdictPill({ verdict }: { verdict: AccountVerdict }) {
    const s = VERDICT_STYLE[verdict]
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', height: 20,
            padding: '0 6px', borderRadius: 4, fontSize: 11, lineHeight: 'normal',
            backgroundColor: s.bg, color: s.color, whiteSpace: 'nowrap', flexShrink: 0,
        }}>
            {s.label}
        </span>
    )
}

const BRIEF_STYLE: Record<BriefStatus, { bg: string; label: string }> = {
    fresh:    { bg: 'rgba(65,219,182,0.1)',  label: 'Fresh' },
    edited:   { bg: '#f4f2ff',               label: 'Edited' },
    drafting: { bg: 'rgba(255,206,111,0.1)', label: 'Drafting' },
    awaiting: { bg: '#f4f2ff',               label: 'Awaiting' },
}

function BriefPill({ status, version }: { status: BriefStatus; version: number }) {
    const s = BRIEF_STYLE[status]
    return (
        <span style={{
            display: 'inline-flex', alignItems: 'center', height: 20,
            padding: '0 6px', borderRadius: 4, fontSize: 11, lineHeight: 'normal',
            backgroundColor: s.bg, color: '#2e2a41', whiteSpace: 'nowrap', flexShrink: 0,
        }}>
            {s.label} v{version}
        </span>
    )
}

function FitCell({ score }: { score: number | null }) {
    if (score === null) {
        return <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b' }}>—</span>
    }
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <TableScoreBadge score={score} />
            <span style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: '#e9e5ff', overflow: 'hidden', flexShrink: 0 }}>
                <span style={{ display: 'block', width: `${score}%`, height: '100%', backgroundColor: '#41dbb6' }} />
            </span>
        </span>
    )
}

function AccountActionMenu({ accountId, onViewBrief }: { accountId: string; onViewBrief: () => void }) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!open) return
        function handle(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('mousedown', handle)
        return () => document.removeEventListener('mousedown', handle)
    }, [open])

    return (
        <div ref={ref} style={{ position: 'relative' }}>
            <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setOpen(v => !v) }}
                style={{
                    background: 'none', border: 'none', cursor: 'pointer', padding: 4,
                    display: 'flex', alignItems: 'center', borderRadius: 4,
                    color: open ? '#7b61ff' : '#2e2a41',
                    backgroundColor: open ? '#f4f2ff' : 'transparent',
                    transition: 'background-color 120ms, color 120ms',
                }}
            >
                <Icon name="more_horiz" size={24} />
            </button>

            {open && (
                <ul
                    role="menu"
                    style={{
                        position: 'absolute', right: 0, top: 'calc(100% + 4px)',
                        backgroundColor: '#ffffff', border: '1px solid #e9e5ff',
                        borderRadius: 8, boxShadow: '0 4px 16px rgba(46,42,65,0.12)',
                        padding: 4, zIndex: 100, minWidth: 160,
                        listStyle: 'none', margin: 0, fontFamily: '"Google Sans Flex", sans-serif',
                    }}
                >
                    <ListItem label="View brief" onClick={() => { setOpen(false); onViewBrief() }} />
                    <ListItem label="Edit" onClick={() => { setOpen(false); console.log('edit', accountId) }} />
                    <ListItem label="Remove from book" onClick={() => { setOpen(false); console.log('remove', accountId) }} />
                </ul>
            )}
        </div>
    )
}

export function AccountTable({ accounts }: AccountTableProps) {
    const router = useRouter()
    const [rows, setRows] = useState(accounts)
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

    useEffect(() => { setRows(accounts) }, [accounts])

    function sortByName() {
        const dir = sortDir === 'asc' ? 'desc' : 'asc'
        setSortDir(dir)
        setRows(prev => [...prev].sort((a, b) =>
            dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
        ))
    }

    const BORDER = TABLE_BORDER
    const ROW_H = TABLE_ROW_HEIGHT

    const headerStyle: React.CSSProperties = {
        fontSize: 'var(--text-caption-lg-size)',
        lineHeight: 'var(--text-caption-lg-lh)',
        color: '#2e2a41',
        whiteSpace: 'nowrap',
    }

    return (
        <div style={{ backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden', width: '100%', fontFamily: '"Google Sans Flex", sans-serif' }}>

            {/* Header */}
            <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER }}>
                <button
                    type="button"
                    onClick={sortByName}
                    style={{ display: 'flex', alignItems: 'center', gap: 4, height: '100%', flex: '1 1 0', minWidth: 200, padding: '0 20px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"Google Sans Flex", sans-serif' }}
                >
                    <span style={headerStyle}>Account</span>
                    <Icon name="sort_by_alpha" size={20} className="text-[#7e7c8b]" />
                </button>

                <div style={{ width: 100, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                    <span style={headerStyle}>Status</span>
                </div>

                <div style={{ width: 120, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                    <span style={headerStyle}>Fit</span>
                </div>

                <div style={{ flex: '1 1 0', minWidth: 160, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                    <span style={headerStyle}>Trigger</span>
                </div>

                <div style={{ width: 110, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                    <span style={headerStyle}>Brief</span>
                </div>

                <div style={{ width: 100, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                    <span style={headerStyle}>Window</span>
                </div>

                <div style={{ width: 80, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                    <span style={headerStyle}>Actions</span>
                </div>
            </div>

            {/* Rows */}
            {rows.map(row => (
                <div
                    key={row.id}
                    onClick={() => router.push(`/automation/accounts/${row.id}`)}
                    style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, cursor: 'pointer', transition: 'background-color 120ms' }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#fbfaff')}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >

                    {/* Account */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: '100%', flex: '1 1 0', minWidth: 200, padding: '0 20px', overflow: 'hidden' }}>
                        <Avatar type="company" initials={row.initials} size="sm" />
                        <Tooltip content={row.name}>
                            <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', fontWeight: 500 }}>
                                {row.name}
                            </span>
                        </Tooltip>
                    </div>

                    {/* Status */}
                    <div style={{ width: 100, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                        <VerdictPill verdict={row.verdict} />
                    </div>

                    {/* Fit */}
                    <div style={{ width: 120, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                        <FitCell score={row.fitScore} />
                    </div>

                    {/* Trigger */}
                    <div style={{ flex: '1 1 0', minWidth: 160, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%', overflow: 'hidden' }}>
                        <Tooltip content={row.trigger}>
                            <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>
                                {row.trigger}
                            </span>
                        </Tooltip>
                    </div>

                    {/* Brief */}
                    <div style={{ width: 110, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                        <BriefPill status={row.briefStatus} version={row.briefVersion} />
                    </div>

                    {/* Window */}
                    <div style={{ width: 100, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', height: '100%' }}>
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: row.window === '—' ? '#7e7c8b' : '#2e2a41' }}>
                            {row.window}
                        </span>
                    </div>

                    {/* Actions */}
                    <div style={{ width: 80, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                        <AccountActionMenu accountId={row.id} onViewBrief={() => router.push(`/automation/accounts/${row.id}`)} />
                    </div>
                </div>
            ))}
        </div>
    )
}
