'use client'

import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { HealthBadge } from '@/components/ui/HealthBadge'
import { TABLE_ROW_HEIGHT, TABLE_BORDER, TableNum, TableRateBadge } from '@/components/ui/TablePrimitives'
import type { SenderStats, SenderRow } from '@/types/dashboard'

// ─── Types ────────────────────────────────────────────────────────────────────

type SortKey = 'name' | 'health' | 'connectionsSent' | 'connectionsAccepted' | 'messagesSent' | 'messagesReplied'
type SortDir = 'asc' | 'desc'

// ─── Sub-components ───────────────────────────────────────────────────────────

function SortIcon({ col, active, dir }: { col: string; active: boolean; dir: SortDir }) {
    if (col === 'name') return <Icon name="sort_by_alpha" size={20} className={active ? 'text-[#7b61ff]' : 'text-[#7e7c8b]'} />
    if (active) return <Icon name={dir === 'asc' ? 'arrow_upward' : 'arrow_downward'} size={20} className="text-[#7b61ff]" />
    return <Icon name="swap_vert" size={20} className="text-[#7e7c8b]" />
}

function DataCell({ value }: { value: number }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', flex: '1 0 0', minWidth: 0, height: '100%', paddingLeft: 20, paddingRight: 20 }}>
            <TableNum value={value} />
        </div>
    )
}

function DataCellWithRate({ value, rate }: { value: number; rate: number }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: '1 0 0', minWidth: 0, height: '100%', paddingLeft: 20, paddingRight: 20 }}>
            <TableNum value={value} />
            <TableRateBadge rate={rate} />
        </div>
    )
}

// ─── Component ────────────────────────────────────────────────────────────────

interface SenderTableProps {
    totalStats: SenderStats
    senders: SenderRow[]
    className?: string
}

const HEALTH_ORDER = { healthy: 0, 'shadow-ban': 1, restricted: 2, banned: 3 }

export function SenderTable({ totalStats, senders, className = '' }: SenderTableProps) {
    const [sortKey, setSortKey] = useState<SortKey>('messagesReplied')
    const [sortDir, setSortDir] = useState<SortDir>('desc')

    function handleSort(key: SortKey) {
        if (key === sortKey) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
        else { setSortKey(key); setSortDir('desc') }
    }

    const sorted = [...senders].sort((a, b) => {
        let cmp = 0
        switch (sortKey) {
            case 'name': cmp = a.name.localeCompare(b.name); break
            case 'health': cmp = HEALTH_ORDER[a.health] - HEALTH_ORDER[b.health]; break
            case 'connectionsSent': cmp = a.stats.connectionsSent - b.stats.connectionsSent; break
            case 'connectionsAccepted': cmp = a.stats.connectionsAccepted - b.stats.connectionsAccepted; break
            case 'messagesSent': cmp = a.stats.messagesSent - b.stats.messagesSent; break
            case 'messagesReplied': cmp = a.stats.messagesReplied - b.stats.messagesReplied; break
        }
        return sortDir === 'asc' ? cmp : -cmp
    })

    const ROW_H = TABLE_ROW_HEIGHT
    const BORDER = TABLE_BORDER
    const COL_BASE: React.CSSProperties = {
        display: 'flex', alignItems: 'center', gap: 4,
        flex: '1 0 0', minWidth: 0, height: '100%', paddingLeft: 20, paddingRight: 20,
    }

    function HeaderCell({ col, label }: { col: SortKey; label: string }) {
        return (
            <button
                type="button"
                onClick={() => handleSort(col)}
                style={{ ...COL_BASE, background: 'none', border: 'none', cursor: 'pointer', fontFamily: '"Google Sans Flex", sans-serif' }}
            >
                <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', whiteSpace: 'nowrap' }}>
                    {label}
                </span>
                <SortIcon col={col} active={sortKey === col} dir={sortDir} />
            </button>
        )
    }

    return (
        <div
            className={className}
            style={{ backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden', width: '100%', fontFamily: '"Google Sans Flex", sans-serif' }}
        >
            {/* ── Header ── */}
            <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, backgroundColor: '#ffffff', position: 'sticky', top: 0 }}>
                <HeaderCell col="name" label="Sender profile" />
                <HeaderCell col="health" label="Health" />
                <HeaderCell col="connectionsSent" label="Connections sent" />
                <HeaderCell col="connectionsAccepted" label="Connections accepted" />
                <HeaderCell col="messagesSent" label="Messages sent" />
                <HeaderCell col="messagesReplied" label="Messages replies" />
            </div>

            {/* ── Overall stats row ── */}
            <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, backgroundColor: '#ffffff' }}>
                <div style={{ ...COL_BASE }}>
                    <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>
                        Overall stats
                    </span>
                </div>
                {/* health cell — empty */}
                <div style={{ flex: '1 0 0', minWidth: 0, height: '100%', paddingLeft: 20, paddingRight: 20 }} />
                <DataCell value={totalStats.connectionsSent} />
                <DataCellWithRate value={totalStats.connectionsAccepted} rate={totalStats.connectionsAcceptedRate} />
                <DataCell value={totalStats.messagesSent} />
                <DataCellWithRate value={totalStats.messagesReplied} rate={totalStats.messagesRepliedRate} />
            </div>

            {/* ── Sender rows ── */}
            {sorted.map(sender => (
                <div key={sender.id} style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, backgroundColor: '#ffffff' }}>
                    {/* Profile cell */}
                    <div style={{ ...COL_BASE, gap: 8 }}>
                        <Avatar
                            type={sender.avatarUrl ? 'client' : 'no-picture'}
                            src={sender.avatarUrl ?? undefined}
                            initials={sender.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                            size="sm"
                            alt={sender.name}
                        />
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', fontWeight: 500, color: '#2e2a41', whiteSpace: 'nowrap' }}>
                                {sender.name}
                            </span>
                            <span style={{ fontSize: 'var(--text-caption-sm-size)', lineHeight: 'normal', color: '#7e7c8b', whiteSpace: 'nowrap' }}>
                                {sender.campaignName}
                            </span>
                        </div>
                    </div>
                    {/* Health cell */}
                    <div style={{ ...COL_BASE }}>
                        <HealthBadge status={sender.health} />
                    </div>
                    <DataCell value={sender.stats.connectionsSent} />
                    <DataCellWithRate value={sender.stats.connectionsAccepted} rate={sender.stats.connectionsAcceptedRate} />
                    <DataCell value={sender.stats.messagesSent} />
                    <DataCellWithRate value={sender.stats.messagesReplied} rate={sender.stats.messagesRepliedRate} />
                </div>
            ))}
        </div>
    )
}
