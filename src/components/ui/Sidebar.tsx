import { useState } from 'react'
import { Avatar } from './Avatar'
import { Icon } from './Icon'
import { FolderNavItem } from './FolderNavItem'
import { LowerMenu, type AccountType } from './LowerMenu'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface NavFolder {
    id: string
    label: string
    icon?: string
    children?: NavItem[]
}

export interface NavItem {
    id: string
    label: string
    icon?: string
    isFile?: boolean
    children?: NavItem[]
}

export interface AutomationNavItem {
    id: string
    label: string
    icon: string // Material Symbol name or 'linkedin'
}

// ─── Defaults ─────────────────────────────────────────────────────────────────

const DEFAULT_FOLDERS: NavFolder[] = [
    {
        id: 'company',
        label: 'Company folder',
        icon: 'work',
        children: [
            {
                id: 'target',
                label: 'Target',
                icon: 'my_location',
                children: [
                    { id: 'industries', label: 'Industries', isFile: true },
                    { id: 'icp', label: 'ICP', isFile: true },
                    { id: 'value-props', label: 'Value Props', isFile: true },
                    { id: 'company-size', label: 'Company Size', isFile: true },
                    { id: 'location', label: 'Location', isFile: true },
                ],
            },
            { id: 'messaging', label: 'Messaging Sequences', icon: 'mail' },
            { id: 'companies', label: 'Companies & Signals', icon: 'work' },
            { id: 'leads', label: 'Leads', icon: 'group' },
        ],
    },
]

const DEFAULT_AUTOMATION_NAV: AutomationNavItem[] = [
    { id: 'dashboard',       label: 'Dashboard',       icon: 'dashboard' },
    { id: 'inbox',           label: 'Inbox',            icon: 'mail' },
    { id: 'contacts',        label: 'Contact list',     icon: 'person_add' },
    { id: 'automation',      label: 'Automation',       icon: 'auto_mode' },
    { id: 'connect-senders', label: 'Connect senders',  icon: 'linkedin' },
]

// ─── Props ────────────────────────────────────────────────────────────────────

interface SidebarProps {
    variant?: 'default' | 'automation'
    // default variant
    model?: string
    folders?: NavFolder[]
    // automation variant
    campaignName?: string
    navItems?: AutomationNavItem[]
    // shared
    accountType?: AccountType
    userName?: string
    activeId?: string
    onSelect?: (id: string) => void
    onLogout?: () => void
    onUpgrade?: () => void
    className?: string
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Figma node 1426:1076 — favicon: 24×24 purple rounded square used in collapsed state
function BirdivaFavicon() {
    return (
        <div style={{ width: 24, height: 24, backgroundColor: '#7b61ff', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ color: '#ffffff', fontSize: 9, fontWeight: 700, fontFamily: 'Commissioner, sans-serif' }}>bd</span>
        </div>
    )
}

function LinkedInIcon({ size = 20 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden>
            <rect width="20" height="20" rx="3" fill="#2e2a41" />
            <rect x="4" y="8" width="2.5" height="8" rx="0.5" fill="white" />
            <circle cx="5.25" cy="5.5" r="1.5" fill="white" />
            <path d="M9 8h2.3v1.1h.03c.32-.6 1.1-1.2 2.27-1.2 2.43 0 2.88 1.6 2.88 3.68V16h-2.4v-4c0-.95-.02-2.18-1.33-2.18-1.33 0-1.53 1.04-1.53 2.11V16H9V8z" fill="white" />
        </svg>
    )
}

function AutomationNavIcon({ icon, size = 20 }: { icon: string; size?: number }) {
    if (icon === 'linkedin') return <LinkedInIcon size={size} />
    return <Icon name={icon} size={size} filled className="text-[#2e2a41]" />
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Sidebar({
    variant = 'default',
    model = 'SMB Strategist',
    folders = DEFAULT_FOLDERS,
    campaignName = 'Company Name',
    navItems = DEFAULT_AUTOMATION_NAV,
    accountType = 'free',
    userName = 'Fura',
    activeId,
    onSelect,
    onLogout,
    onUpgrade,
    className = '',
}: SidebarProps) {
    const [expanded, setExpanded] = useState<Record<string, boolean>>({})
    const [isCollapsed, setIsCollapsed] = useState(false)

    function toggle(id: string) {
        setExpanded(s => ({ ...s, [id]: !s[id] }))
    }

    function renderFolderItems(items: NavItem[], depth = 1) {
        return items.map(item => {
            const isExpanded = expanded[item.id]
            const hasChildren = (item.children?.length ?? 0) > 0
            return (
                <div key={item.id}>
                    <FolderNavItem
                        label={item.label}
                        icon={item.icon ?? 'folder'}
                        active={activeId === item.id}
                        collapsed={!isExpanded}
                        isFile={item.isFile}
                        depth={depth}
                        iconOnly={isCollapsed}
                        onClick={() => {
                            if (hasChildren) toggle(item.id)
                            onSelect?.(item.id)
                        }}
                    />
                    {!isCollapsed && isExpanded && item.children && renderFolderItems(item.children, depth + 1)}
                </div>
            )
        })
    }

    // ─── Shared layout values ───────────────────────────────────────────────
    // Figma: expanded w-266 px-20 | collapsed w-80 px-12 | py-32 both variants
    const px = isCollapsed ? 12 : 20

    return (
        <div
            className={['flex flex-col items-center justify-between h-full overflow-hidden transition-[width] duration-200', className].join(' ')}
            style={{
                width: isCollapsed ? 80 : 266,
                backgroundColor: '#fbfaff',
                fontFamily: 'Commissioner, sans-serif',
                paddingLeft: px,
                paddingRight: 'var(--spacing-m)',
                paddingTop: 32,
                paddingBottom: 32,
            }}
        >
            {/* ── Upper menu ── */}
            <div className="flex flex-col gap-[20px] items-center w-full">

                {/* Logo row */}
                <div className="flex items-center justify-between w-full" style={{ height: 24 }}>
                    {isCollapsed
                        ? <BirdivaFavicon />
                        : <img src="/logo.svg" alt="birdiva" style={{ width: 86, height: 20 }} />
                    }
                    <button
                        type="button"
                        onClick={() => setIsCollapsed(v => !v)}
                        className="flex items-center justify-center rounded-[6px] hover:bg-[#f4f2ff] transition-colors"
                        style={{ width: 24, height: 24, color: '#2e2a41' }}
                        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        <Icon name={isCollapsed ? 'chevron_right' : 'chevron_left'} size={20} />
                    </button>
                </div>

                {/* ── Model / Campaign selector ── */}
                {variant === 'default' ? (
                    <button
                        type="button"
                        title={isCollapsed ? `Model: ${model}` : undefined}
                        className="flex items-center rounded-[8px] hover:bg-[#f4f2ff] transition-colors shrink-0"
                        style={{
                            backgroundColor: '#ffffff',
                            width: '100%',
                            paddingLeft: isCollapsed ? 0 : 16,
                            paddingRight: isCollapsed ? 0 : 16,
                            paddingTop: 12,
                            paddingBottom: 12,
                            justifyContent: isCollapsed ? 'center' : 'space-between',
                            gap: isCollapsed ? 0 : 8,
                        }}
                    >
                        <div className="flex items-center gap-[8px]">
                            <Avatar type="birdiva" size="sm" className="shrink-0" />
                            {!isCollapsed && (
                                <div className="flex flex-col items-start">
                                    <span style={{ color: '#7e7c8b', fontSize: 'var(--text-caption-sm-size)', lineHeight: 'normal' }}>
                                        Model:
                                    </span>
                                    <span className="whitespace-nowrap" style={{ color: '#2e2a41', fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)' }}>
                                        {model}
                                    </span>
                                </div>
                            )}
                        </div>
                        {!isCollapsed && <Icon name="arrow_drop_down" size={24} className="text-[#7e7c8b] shrink-0" />}
                    </button>
                ) : (
                    <button
                        type="button"
                        title={isCollapsed ? `Birdiva Automation — ${campaignName}` : undefined}
                        className="flex items-center rounded-[8px] hover:bg-[#f4f2ff] transition-colors shrink-0"
                        style={{
                            backgroundColor: '#ffffff',
                            width: '100%',
                            paddingLeft: isCollapsed ? 0 : 16,
                            paddingRight: isCollapsed ? 0 : 16,
                            paddingTop: 12,
                            paddingBottom: 12,
                            justifyContent: isCollapsed ? 'center' : 'space-between',
                            gap: isCollapsed ? 0 : 8,
                        }}
                    >
                        <div className="flex items-center gap-[8px]">
                            {/* Dark bolt avatar — Figma: bg-#2e2a41 circle 32×32 */}
                            <div style={{ width: 32, height: 32, backgroundColor: '#2e2a41', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <Icon name="bolt" size={24} className="text-white" />
                            </div>
                            {!isCollapsed && (
                                <div className="flex flex-col items-start">
                                    <span style={{ color: '#7e7c8b', fontSize: 'var(--text-caption-sm-size)', lineHeight: 'normal', whiteSpace: 'nowrap' }}>
                                        Birdiva Automation
                                    </span>
                                    <span className="whitespace-nowrap" style={{ color: '#2e2a41', fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)' }}>
                                        {campaignName}
                                    </span>
                                </div>
                            )}
                        </div>
                        {!isCollapsed && <Icon name="arrow_drop_down" size={24} className="text-[#7e7c8b] shrink-0" />}
                    </button>
                )}

                {/* ── Nav items ── */}
                {variant === 'default' ? (
                    <div
                        className="flex flex-col w-full"
                        style={{ backgroundColor: '#ffffff', borderRadius: 8, padding: 8 }}
                    >
                        {folders.map(folder => {
                            const isExpanded = expanded[folder.id]
                            return (
                                <div key={folder.id}>
                                    <FolderNavItem
                                        label={folder.label}
                                        icon={folder.icon ?? 'work'}
                                        active={activeId === folder.id}
                                        collapsed={!isExpanded}
                                        depth={0}
                                        iconOnly={isCollapsed}
                                        onClick={() => {
                                            if (!isCollapsed) toggle(folder.id)
                                            onSelect?.(folder.id)
                                        }}
                                    />
                                    {!isCollapsed && isExpanded && folder.children && renderFolderItems(folder.children, 1)}
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <div
                        className="flex flex-col w-full"
                        style={{ backgroundColor: '#ffffff', borderRadius: 8, padding: 8, gap: 4 }}
                    >
                        {navItems.map(item => {
                            const isActive = activeId === item.id
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => onSelect?.(item.id)}
                                    title={isCollapsed ? item.label : undefined}
                                    className={['flex items-center rounded-[8px] transition-colors shrink-0 w-full', isActive ? 'bg-[#f4f2ff]' : 'bg-white hover:bg-[#f4f2ff]'].join(' ')}
                                    style={{
                                        height: 36,
                                        paddingTop: 12,
                                        paddingBottom: 12,
                                        paddingLeft: 12,
                                        paddingRight: isCollapsed ? 12 : 16,
                                        justifyContent: isCollapsed ? 'center' : 'flex-start',
                                        gap: isCollapsed ? 0 : 4,
                                    }}
                                >
                                    <span style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <AutomationNavIcon icon={item.icon} size={20} />
                                    </span>
                                    {!isCollapsed && (
                                        <span style={{
                                            fontSize: 'var(--text-caption-lg-size)',
                                            lineHeight: 'var(--text-caption-lg-lh)',
                                            fontWeight: 'var(--text-caption-lg-weight)',
                                            color: '#2e2a41',
                                            whiteSpace: 'nowrap',
                                        }}>
                                            {item.label}
                                        </span>
                                    )}
                                </button>
                            )
                        })}
                    </div>
                )}
            </div>

            {/* ── Lower menu — shared across both variants ── */}
            <LowerMenu
                accountType={accountType}
                userName={userName}
                onLogout={onLogout}
                onUpgrade={onUpgrade}
                collapsed={isCollapsed}
            />
        </div>
    )
}
