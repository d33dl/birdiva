'use client'

import { useState, useRef, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Toggle } from '@/components/ui/Toggle'
import { Icon } from '@/components/ui/Icon'
import { Tooltip } from '@/components/ui/Tooltip'
import { TABLE_ROW_HEIGHT, TABLE_BORDER, TableNum, TableRateBadge, TableTagPill } from '@/components/ui/TablePrimitives'
import { ListItem } from '@/components/ui/Select'
import type { CampaignRow } from '@/types/campaigns'

export interface CampaignMenuItem {
    label: string
    onClick: () => void
}

interface CampaignTableProps {
    campaigns: CampaignRow[]
    /**
     * Makes the table controlled: the toggle calls this instead of flipping its
     * own copy, and rows follow `campaigns` as it changes (e.g. live stats).
     */
    onToggleActive?: (id: string, active: boolean) => void
    /** Campaign names become links to this page. */
    getHref?: (id: string) => string
    /** Row actions; defaults to "Edit" in the builder. */
    menuItems?: (row: CampaignRow) => CampaignMenuItem[]
}

/** Fixed, so spare width goes to the campaign name rather than the menu column. */
const ACTIONS_W = 88
/** Fixed widths so every row lines up with the header, whatever its content. */
const SENDERS_W = 120
const TAGS_W = 160

function Divider() {
    return <span style={{ width: 1, height: 16, backgroundColor: '#e9e5ff', flexShrink: 0 }} />
}

function StatCell({ children, width }: { children: React.ReactNode; width: number }) {
    return (
        <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            height: '100%', width, padding: '0 20px', flexShrink: 0,
        }}>
            {children}
        </div>
    )
}


function ActionMenu({ row, items }: { row: CampaignRow; items?: CampaignMenuItem[] }) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    const router = useRouter()

    useEffect(() => {
        function handle(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('mousedown', handle)
        return () => document.removeEventListener('mousedown', handle)
    }, [])

    const entries = items ?? [{ label: 'Edit', onClick: () => router.push(`/automation/builder?campaign=${row.id}`) }]

    return (
        <div ref={ref} style={{ position: 'relative' }}>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setOpen(v => !v)}
                aria-label={`Actions for ${row.name}`}
                aria-expanded={open}
                aria-haspopup="menu"
                style={{
                    padding: 4, textDecoration: 'none', display: 'flex', alignItems: 'center',
                    color: open ? '#7b61ff' : '#2e2a41',
                    backgroundColor: open ? '#f4f2ff' : 'transparent',
                }}
            >
                <Icon name="more_horiz" size={24} />
            </Button>

            {open && (
                <ul
                    role="menu"
                    style={{
                        position: 'absolute',
                        right: 0,
                        top: 'calc(100% + 4px)',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e9e5ff',
                        borderRadius: 8,
                        boxShadow: '0 4px 16px rgba(46,42,65,0.12)',
                        padding: 4,
                        zIndex: 100,
                        minWidth: 160,
                        listStyle: 'none',
                        margin: 0,
                        fontFamily: '"Google Sans Flex", sans-serif',
                    }}
                >
                    {entries.map(item => (
                        <ListItem
                            key={item.label}
                            label={item.label}
                            onClick={() => {
                                setOpen(false)
                                item.onClick()
                            }}
                        />
                    ))}
                </ul>
            )}
        </div>
    )
}

export function CampaignTable({ campaigns, onToggleActive, getHref, menuItems }: CampaignTableProps) {
    const controlled = onToggleActive !== undefined
    const [localRows, setLocalRows] = useState(campaigns)
    const [sortDir, setSortDir] = useState<'asc' | 'desc' | null>(null)

    const rows = useMemo(() => {
        const base = controlled ? campaigns : localRows
        if (!sortDir) return base
        return [...base].sort((a, b) =>
            sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
        )
    }, [controlled, campaigns, localRows, sortDir])

    function toggleActive(row: CampaignRow) {
        if (onToggleActive) {
            onToggleActive(row.id, !row.active)
            return
        }
        // Optimistic toggle — API: PATCH /api/automation/campaigns/:id { active }
        setLocalRows(prev => prev.map(r => r.id === row.id ? { ...r, active: !r.active } : r))
    }

    function sortByName() {
        setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    }

    const BORDER = TABLE_BORDER
    const ROW_H = TABLE_ROW_HEIGHT

    return (
        <div style={{ backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden', width: '100%', fontFamily: '"Google Sans Flex", sans-serif' }}>

            {/* ── Header ── */}
            <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, backgroundColor: '#ffffff' }}>

                {/* Campaign */}
                <div style={{ display: 'flex', alignItems: 'center', height: '100%', flex: '1 1 0', minWidth: 160, padding: '0 12px' }}>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={sortByName}
                        aria-label={`Sort by campaign name${sortDir ? (sortDir === 'asc' ? ', A to Z' : ', Z to A') : ''}`}
                        style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', textDecoration: 'none', color: '#2e2a41', fontWeight: 400 }}
                    >
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', whiteSpace: 'nowrap' }}>Campaign</span>
                        <Icon name="sort_by_alpha" size={20} className="text-[#7e7c8b]" />
                    </Button>
                </div>

                {/* Senders */}
                <div style={{ width: SENDERS_W, flexShrink: 0, height: '100%', display: 'flex', alignItems: 'center', padding: '0 20px' }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>Senders</span>
                </div>

                {/* Tags */}
                <div style={{ width: TAGS_W, flexShrink: 0, height: '100%', display: 'flex', alignItems: 'center', padding: '0 20px' }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>Tags</span>
                </div>

                {/* Connection stats */}
                <div style={{ width: 193, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', flexShrink: 0 }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', whiteSpace: 'nowrap' }}>Connection stats</span>
                    <span style={{ fontSize: 'var(--text-caption-sm-size)', lineHeight: 'normal', color: '#7e7c8b', whiteSpace: 'nowrap' }}>Sent / Connected / Conversion</span>
                </div>

                {/* Messaging stats */}
                <div style={{ width: 175, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', flexShrink: 0 }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', whiteSpace: 'nowrap' }}>Messaging stats</span>
                    <span style={{ fontSize: 'var(--text-caption-sm-size)', lineHeight: 'normal', color: '#7e7c8b', whiteSpace: 'nowrap' }}>Sent / Replied / Conversion</span>
                </div>

                {/* Contacts */}
                <div style={{ width: 170, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', flexShrink: 0 }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', whiteSpace: 'nowrap' }}>Contacts</span>
                    <span style={{ fontSize: 'var(--text-caption-sm-size)', lineHeight: 'normal', color: '#7e7c8b', whiteSpace: 'nowrap' }}>In progress / Done / Failed</span>
                </div>

                {/* Actions */}
                <div style={{ width: ACTIONS_W, flexShrink: 0, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 20px' }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>Actions</span>
                </div>
            </div>

            {/* ── Rows ── */}
            {rows.map(row => (
                <div key={row.id} style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, backgroundColor: '#ffffff' }}>

                    {/* Campaign cell */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: '100%', flex: '1 1 0', minWidth: 160, padding: '0 20px', overflow: 'hidden' }}>
                        <Toggle
                            size="md"
                            checked={row.active}
                            disabled={row.toggleDisabled}
                            aria-label={`${row.active ? 'Pause' : 'Resume'} ${row.name}`}
                            onChange={() => toggleActive(row)}
                        />
                        <Tooltip content={row.name} className="flex-1 min-w-0 overflow-hidden">
                            {getHref ? (
                                <Link href={getHref(row.id)} style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', fontWeight: 500, textDecoration: 'none' }}>
                                    {row.name}
                                </Link>
                            ) : (
                                <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>
                                    {row.name}
                                </span>
                            )}
                        </Tooltip>
                    </div>

                    {/* Senders cell */}
                    <div style={{ width: SENDERS_W, flexShrink: 0, height: '100%', display: 'flex', alignItems: 'center', padding: '0 20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                            {row.senders.map((s, i) => (
                                <div
                                    key={s.id + i}
                                    style={{
                                        marginRight: i < row.senders.length - 1 ? -4 : 0,
                                        zIndex: row.senders.length - i,
                                        position: 'relative',
                                        borderRadius: '50%',
                                        border: '1px solid #f4f2ff',
                                        flexShrink: 0,
                                    }}
                                >
                                    <Avatar
                                        src={s.avatarUrl ?? undefined}
                                        initials={s.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                                        size="sm"
                                        alt={s.name}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tags cell */}
                    <div style={{ width: TAGS_W, flexShrink: 0, height: '100%', display: 'flex', alignItems: 'center', gap: 4, padding: '0 20px', overflow: 'hidden' }}>
                        {row.tags.map(tag => (
                            <TableTagPill key={tag.id} label={tag.label} />
                        ))}
                    </div>

                    {/* Connection stats */}
                    <StatCell width={193}>
                        <TableNum value={row.connectionStats.sent} />
                        <Divider />
                        <TableNum value={row.connectionStats.connected} />
                        <Divider />
                        <TableRateBadge rate={row.connectionStats.conversionRate} />
                    </StatCell>

                    {/* Messaging stats */}
                    <StatCell width={175}>
                        <TableNum value={row.messagingStats.sent} />
                        <Divider />
                        <TableNum value={row.messagingStats.replied} />
                        <Divider />
                        <TableRateBadge rate={row.messagingStats.conversionRate} />
                    </StatCell>

                    {/* Contacts */}
                    <StatCell width={170}>
                        <TableNum value={row.contactStats.inProgress} />
                        <Divider />
                        <TableNum value={row.contactStats.done} />
                        <Divider />
                        <TableNum value={row.contactStats.failed} />
                    </StatCell>

                    {/* Actions */}
                    <div style={{ width: ACTIONS_W, flexShrink: 0, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 20px' }}>
                        <ActionMenu row={row} items={menuItems?.(row)} />
                    </div>
                </div>
            ))}
        </div>
    )
}
