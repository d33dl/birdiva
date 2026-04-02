'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Avatar } from '@/components/ui/Avatar'
import { Toggle } from '@/components/ui/Toggle'
import { Icon } from '@/components/ui/Icon'
import { Tooltip } from '@/components/ui/Tooltip'
import { TABLE_ROW_HEIGHT, TABLE_BORDER, TableNum, TableRateBadge } from '@/components/ui/TablePrimitives'
import { ListItem } from '@/components/ui/Select'
import type { CampaignRow } from '@/types/campaigns'

interface CampaignTableProps {
    campaigns: CampaignRow[]
}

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


function ActionMenu({ campaignId }: { campaignId: string }) {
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

    return (
        <div ref={ref} style={{ position: 'relative' }}>
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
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
                        position: 'absolute',
                        right: 0,
                        top: 'calc(100% + 4px)',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e9e5ff',
                        borderRadius: 8,
                        boxShadow: '0 4px 16px rgba(46,42,65,0.12)',
                        padding: 4,
                        zIndex: 100,
                        minWidth: 140,
                        listStyle: 'none',
                        margin: 0,
                        fontFamily: 'Commissioner, sans-serif',
                    }}
                >
                    <ListItem
                        label="Edit"
                        onClick={() => {
                            setOpen(false)
                            router.push(`/automation/builder?campaign=${campaignId}`)
                        }}
                    />
                </ul>
            )}
        </div>
    )
}

export function CampaignTable({ campaigns }: CampaignTableProps) {
    const [rows, setRows] = useState(campaigns)
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

    function toggleActive(id: string) {
        // Optimistic toggle — API: PATCH /api/automation/campaigns/:id { active }
        setRows(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r))
    }

    function sortByName() {
        const dir = sortDir === 'asc' ? 'desc' : 'asc'
        setSortDir(dir)
        setRows(prev => [...prev].sort((a, b) =>
            dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
        ))
    }

    const BORDER = TABLE_BORDER
    const ROW_H = TABLE_ROW_HEIGHT

    return (
        <div style={{ backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden', width: '100%', fontFamily: 'Commissioner, sans-serif' }}>

            {/* ── Header ── */}
            <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, backgroundColor: '#ffffff' }}>

                {/* Campaign */}
                <button
                    type="button"
                    onClick={sortByName}
                    style={{ display: 'flex', alignItems: 'center', gap: 4, height: '100%', flex: '1 1 0', minWidth: 160, padding: '0 20px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Commissioner, sans-serif' }}
                >
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', whiteSpace: 'nowrap' }}>Campaign</span>
                    <Icon name="sort_by_alpha" size={20} className="text-[#7e7c8b]" />
                </button>

                {/* Senders */}
                <div style={{ flex: '1 0 0', maxWidth: 120, height: '100%', display: 'flex', alignItems: 'center', padding: '0 20px' }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>Senders</span>
                </div>

                {/* Tags */}
                <div style={{ flex: '1 0 0', maxWidth: 180, height: '100%', display: 'flex', alignItems: 'center', padding: '0 20px' }}>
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
                <div style={{ flex: '1 0 0', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 20px' }}>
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
                            onChange={() => toggleActive(row.id)}
                        />
                        <Tooltip content={row.name} className="flex-1 min-w-0 overflow-hidden">
                            <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>
                                {row.name}
                            </span>
                        </Tooltip>
                    </div>

                    {/* Senders cell */}
                    <div style={{ flex: '1 0 0', maxWidth: 120, height: '100%', display: 'flex', alignItems: 'center', padding: '0 20px' }}>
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
                    <div style={{ flex: '1 0 0', maxWidth: 180, height: '100%', display: 'flex', alignItems: 'center', gap: 4, padding: '0 20px' }}>
                        {row.tags.map(tag => (
                            <span
                                key={tag.id}
                                style={{
                                    backgroundColor: '#fbfaff',
                                    height: 20,
                                    padding: 4,
                                    borderRadius: 4,
                                    fontSize: 'var(--text-caption-sm-size)',
                                    lineHeight: 'normal',
                                    color: '#2e2a41',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    whiteSpace: 'nowrap',
                                    flexShrink: 0,
                                }}
                            >
                                {tag.label}
                            </span>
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
                    <div style={{ flex: '1 0 0', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 20px' }}>
                        <ActionMenu campaignId={row.id} />
                    </div>
                </div>
            ))}
        </div>
    )
}
