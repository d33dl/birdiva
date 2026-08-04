'use client'

import { useState, useRef, useEffect } from 'react'
import { Icon } from './Icon'
import { LowerMenu, type AccountType } from './LowerMenu'

// ─── Types ────────────────────────────────────────────────────────────────────

type CompanyId = 'birdiva' | 'vispera'

interface CompanyDef {
    id: CompanyId
    label: string
    avatarBg: string
    avatarLetter: string
}

const COMPANIES: CompanyDef[] = [
    { id: 'birdiva', label: 'Birdiva', avatarBg: '#7b61ff', avatarLetter: 'B' },
    { id: 'vispera', label: 'Vispera', avatarBg: '#000000', avatarLetter: 'V' },
]

export interface SidebarProps {
    activeId?: string
    onSelect?: (id: string) => void
    onLogout?: () => void
    onUpgrade?: () => void
    accountType?: AccountType
    userName?: string
    className?: string
}

// ─── Menu definitions ─────────────────────────────────────────────────────────

interface NavItem {
    id: string
    label: string
    icon?: string
    children?: { id: string; label: string }[]
}

const GTM_ITEMS: NavItem[] = [
    { id: 'product-overview', label: 'Product overview', icon: 'work' },
    {
        id: 'target-settings',
        label: 'Target settings',
        icon: 'gps_fixed',
        children: [
            { id: 'industries', label: 'Industries' },
        ],
    },
    { id: 'buying-signals',    label: 'Buying signals',    icon: 'cell_tower' },
    { id: 'outreach-cadences', label: 'Outreach cadences', icon: 'mail' },
]

const ADMIN_ITEMS: NavItem[] = [
    { id: 'target-accounts', label: 'Account book', icon: 'assignment_ind' },
]

const AUTOMATION_ITEMS: NavItem[] = [
    { id: 'dashboard',       label: 'Outreach dashboard', icon: 'dashboard' },
    { id: 'inbox',           label: 'Inbox',              icon: 'mail' },
    { id: 'contacts',        label: 'Contact list',       icon: 'person_add' },
    { id: 'automation',      label: 'Campaigns',          icon: 'auto_mode' },
    { id: 'connect-senders', label: 'Connect senders',    icon: 'linkedin' },
]

// ─── Small helpers ─────────────────────────────────────────────────────────────

function LinkedInIcon() {
    return (
        <svg width={20} height={20} viewBox="0 0 20 20" fill="none" aria-hidden>
            <rect width="20" height="20" rx="3" fill="#2e2a41" />
            <rect x="4" y="8" width="2.5" height="8" rx="0.5" fill="white" />
            <circle cx="5.25" cy="5.5" r="1.5" fill="white" />
            <path d="M9 8h2.3v1.1h.03c.32-.6 1.1-1.2 2.27-1.2 2.43 0 2.88 1.6 2.88 3.68V16h-2.4v-4c0-.95-.02-2.18-1.33-2.18-1.33 0-1.53 1.04-1.53 2.11V16H9V8z" fill="white" />
        </svg>
    )
}

// ─── Menu item sub-components ──────────────────────────────────────────────────

function MainItem({
    item,
    active,
    expanded,
    onToggle,
    onSelect,
}: {
    item: NavItem
    active: boolean
    expanded?: boolean
    onToggle?: () => void
    onSelect: () => void
}) {
    const hasChildren = (item.children?.length ?? 0) > 0

    return (
        <div
            role="button"
            tabIndex={0}
            onClick={onSelect}
            onKeyDown={e => e.key === 'Enter' && onSelect()}
            style={{
                height: 36,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: 12,
                paddingRight: hasChildren ? 0 : 12,
                paddingTop: 12,
                paddingBottom: 12,
                borderRadius: 8,
                backgroundColor: active ? '#f4f2ff' : '#ffffff',
                cursor: 'pointer',
                transition: 'background-color 120ms',
                boxSizing: 'border-box',
                width: '100%',
            }}
            onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = '#f4f2ff' }}
            onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = '#ffffff' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <span style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {item.icon === 'linkedin' ? <LinkedInIcon /> : <Icon name={item.icon!} size={20} />}
                </span>
                <span style={{
                    fontSize: 13,
                    lineHeight: '20px',
                    fontFamily: '"Google Sans Flex", sans-serif',
                    color: '#2e2a41',
                    whiteSpace: 'nowrap',
                }}>
                    {item.label}
                </span>
            </div>

            {hasChildren && (
                <button
                    type="button"
                    onClick={e => { e.stopPropagation(); onToggle?.() }}
                    style={{
                        width: 36,
                        height: 36,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 8,
                        color: '#2e2a41',
                        transform: expanded ? 'rotate(180deg)' : 'none',
                        transition: 'transform 150ms',
                    }}
                    aria-label={expanded ? 'Collapse' : 'Expand'}
                >
                    <Icon name="expand_more" size={20} />
                </button>
            )}
        </div>
    )
}

function SubItem({
    label,
    active,
    onSelect,
}: {
    label: string
    active: boolean
    onSelect: () => void
}) {
    return (
        <div
            role="button"
            tabIndex={0}
            onClick={onSelect}
            onKeyDown={e => e.key === 'Enter' && onSelect()}
            style={{
                height: 36,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 36,
                paddingRight: 12,
                paddingTop: 12,
                paddingBottom: 12,
                borderRadius: 8,
                backgroundColor: active ? '#f4f2ff' : '#ffffff',
                cursor: 'pointer',
                transition: 'background-color 120ms',
                boxSizing: 'border-box',
                width: '100%',
            }}
            onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = '#f4f2ff' }}
            onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.backgroundColor = '#ffffff' }}
        >
            <span style={{
                fontSize: 12,
                lineHeight: '16px',
                fontFamily: '"Google Sans Flex", sans-serif',
                color: '#2e2a41',
                whiteSpace: 'nowrap',
            }}>
                {label}
            </span>
        </div>
    )
}

function MenuSection({ items, activeId, onSelect }: {
    items: NavItem[]
    activeId?: string
    onSelect: (id: string) => void
}) {
    const [expanded, setExpanded] = useState<Record<string, boolean>>({})

    function toggle(id: string) {
        setExpanded(s => ({ ...s, [id]: !s[id] }))
    }

    return (
        <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 8,
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            width: '100%',
        }}>
            {items.map(item => {
                const isExpanded = expanded[item.id]
                const hasChildren = (item.children?.length ?? 0) > 0
                return (
                    <div key={item.id}>
                        <MainItem
                            item={item}
                            active={activeId === item.id}
                            expanded={isExpanded}
                            onToggle={hasChildren ? () => toggle(item.id) : undefined}
                            onSelect={() => {
                                if (hasChildren) toggle(item.id)
                                onSelect(item.id)
                            }}
                        />
                        {isExpanded && item.children?.map(child => (
                            <SubItem
                                key={child.id}
                                label={child.label}
                                active={activeId === child.id}
                                onSelect={() => onSelect(child.id)}
                            />
                        ))}
                    </div>
                )
            })}
        </div>
    )
}

// ─── Main component ────────────────────────────────────────────────────────────

export function Sidebar({
    activeId,
    onSelect,
    onLogout,
    onUpgrade,
    accountType = 'free',
    userName = 'Fura',
    className = '',
}: SidebarProps) {
    const [company, setCompany] = useState<CompanyId>('birdiva')
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!dropdownOpen) return
        function handle(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false)
        }
        document.addEventListener('mousedown', handle)
        return () => document.removeEventListener('mousedown', handle)
    }, [dropdownOpen])

    const current = COMPANIES.find(c => c.id === company)!
    const topItems = company === 'birdiva' ? ADMIN_ITEMS : GTM_ITEMS

    function handleSelect(id: string) {
        onSelect?.(id)
    }

    return (
        <div
            className={className}
            style={{
                width: 282,
                flexShrink: 0,
                height: '100%',
                backgroundColor: '#fbfaff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: 20,
                paddingRight: 20,
                paddingTop: 32,
                paddingBottom: 32,
                boxSizing: 'border-box',
                fontFamily: '"Google Sans Flex", sans-serif',
                overflowY: 'auto',
            }}
        >
            {/* ── Upper section ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', width: '100%' }}>

                {/* Logo */}
                <div style={{ height: 24, width: '100%', display: 'flex', alignItems: 'center' }}>
                    <img src="/logo.svg" alt="birdiva" style={{ width: 86, height: 20 }} />
                </div>

                {/* Company selector */}
                <div ref={dropdownRef} style={{ position: 'relative', width: '100%' }}>
                    <button
                        type="button"
                        onClick={() => setDropdownOpen(v => !v)}
                        style={{
                            width: '100%',
                            backgroundColor: '#ffffff',
                            borderRadius: 8,
                            padding: '12px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            border: 'none',
                            cursor: 'pointer',
                            gap: 8,
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                                width: 32,
                                height: 32,
                                borderRadius: 6,
                                backgroundColor: current.avatarBg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                <span style={{ fontSize: 16, fontWeight: 700, color: '#ffffff', fontFamily: '"Google Sans Flex", sans-serif', lineHeight: 1 }}>{current.avatarLetter}</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <span style={{ fontSize: 11, lineHeight: 'normal', color: '#7e7c8b', fontFamily: '"Google Sans Flex", sans-serif' }}>
                                    {company === 'birdiva' ? 'Admin' : 'Company'}
                                </span>
                                <span style={{ fontSize: 15, lineHeight: '22px', color: '#2e2a41', fontFamily: '"Google Sans Flex", sans-serif', whiteSpace: 'nowrap' }}>
                                    {current.label}
                                </span>
                            </div>
                        </div>
                        <Icon name="arrow_drop_down" size={24} />
                    </button>

                    {dropdownOpen && (
                        <div style={{
                            position: 'absolute', left: 0, right: 0, top: 'calc(100% + 4px)',
                            backgroundColor: '#ffffff', border: '1px solid #e9e5ff',
                            borderRadius: 8, boxShadow: '0 4px 16px rgba(46,42,65,0.12)',
                            padding: 4, zIndex: 100,
                        }}>
                            {COMPANIES.map(c => (
                                <button
                                    key={c.id}
                                    type="button"
                                    onClick={() => { setCompany(c.id); setDropdownOpen(false) }}
                                    style={{
                                        width: '100%',
                                        display: 'flex', alignItems: 'center', gap: 8,
                                        padding: '8px 12px', borderRadius: 6,
                                        background: c.id === company ? '#f4f2ff' : 'none',
                                        border: 'none', cursor: 'pointer',
                                        fontFamily: '"Google Sans Flex", sans-serif',
                                        transition: 'background-color 120ms',
                                    }}
                                    onMouseEnter={e => { if (c.id !== company) e.currentTarget.style.backgroundColor = '#f4f2ff' }}
                                    onMouseLeave={e => { if (c.id !== company) e.currentTarget.style.backgroundColor = 'transparent' }}
                                >
                                    <div style={{
                                        width: 24, height: 24, borderRadius: 4,
                                        backgroundColor: c.avatarBg,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                    }}>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', lineHeight: 1 }}>{c.avatarLetter}</span>
                                    </div>
                                    <span style={{ fontSize: 13, color: '#2e2a41' }}>{c.label}</span>
                                    {c.id === company && <span style={{ marginLeft: 'auto', color: '#7b61ff', display: 'flex' }}><Icon name="check" size={16} /></span>}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Top nav (admin or GTM) */}
                <MenuSection items={topItems} activeId={activeId} onSelect={handleSelect} />

                {/* Automation menu */}
                <MenuSection items={AUTOMATION_ITEMS} activeId={activeId} onSelect={handleSelect} />
            </div>

            {/* ── Lower menu ── */}
            <LowerMenu
                accountType={accountType}
                userName={userName}
                onLogout={onLogout}
                onUpgrade={onUpgrade}
            />
        </div>
    )
}
