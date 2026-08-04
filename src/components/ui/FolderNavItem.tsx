import { Icon } from './Icon'

interface FolderNavItemProps {
    label: string
    icon?: string
    active?: boolean
    collapsed?: boolean
    isFile?: boolean
    hasChildren?: boolean // false = no chevron, icon+label start at left edge (pl-8)
    depth?: number // 0 = main (pl-0), 1 = subfolder (pl-12)
    iconOnly?: boolean // collapsed sidebar — icon centered, label hidden, files omitted
    onClick?: () => void
    className?: string
}

// Figma paddingLeft values: main=0, subfolder=12, file=52 (fixed)
const DEPTH_PL: Record<number, number> = { 0: 0, 1: 12 }

export function FolderNavItem({
    label,
    icon = 'work',
    active = false,
    collapsed = true,
    isFile = false,
    hasChildren = true,
    depth = 0,
    iconOnly = false,
    onClick,
    className = '',
}: FolderNavItemProps) {
    // Icon-only mode: used in collapsed sidebar. Files have no icon so they are hidden.
    if (iconOnly) {
        if (isFile) return null
        return (
            <div
                role="button"
                tabIndex={0}
                onClick={onClick}
                onKeyDown={e => e.key === 'Enter' && onClick?.()}
                title={label}
                className={[
                    'flex items-center justify-center h-[36px] rounded-[8px] cursor-pointer select-none transition-colors w-full',
                    active ? 'bg-[#f4f2ff]' : 'hover:bg-[#f4f2ff]',
                    className,
                ].join(' ')}
            >
                <Icon name={icon} size={20} filled className="text-[#2e2a41]" />
            </div>
        )
    }

    const pl = isFile ? 52 : (DEPTH_PL[depth] ?? depth * 12)
    // No-chevron folders: shift icon+label to align with where chevron would end (8px padding)
    const plNoChevron = pl + 8
    const width = isFile ? 222 : 226

    return (
        <div
            role="button"
            tabIndex={0}
            onClick={onClick}
            onKeyDown={e => e.key === 'Enter' && onClick?.()}
            className={[
                'flex items-center h-[36px] rounded-[8px] cursor-pointer select-none transition-colors pr-[16px]',
                active ? 'bg-[#f4f2ff]' : 'hover:bg-[#f4f2ff]',
                className,
            ].join(' ')}
            style={{ paddingLeft: hasChildren || isFile ? pl : plNoChevron, width }}
        >
            {/* Chevron (p-8 = 36px total) — only for folders with children */}
            {!isFile && hasChildren && (
                <span
                    className="flex items-center justify-center shrink-0"
                    style={{ padding: 8, width: 36, height: 36, boxSizing: 'border-box' }}
                >
                    <Icon
                        name={collapsed ? 'chevron_right' : 'expand_more'}
                        size={20}
                        className="text-[#2e2a41]"
                    />
                </span>
            )}

            {/* Icon + label */}
            <span className="flex items-center gap-[4px] min-w-0">
                {!isFile && (
                    <Icon name={icon} size={20} filled className="text-[#2e2a41] shrink-0" />
                )}
                <span
                    className="truncate"
                    style={{
                        color: '#2e2a41',
                        fontFamily: '"Google Sans Flex", sans-serif',
                        fontSize: isFile ? 'var(--text-caption-md-size)' : 'var(--text-caption-lg-size)',
                        fontWeight: isFile ? 'var(--text-caption-md-weight)' : 'var(--text-caption-lg-weight)',
                        lineHeight: isFile ? 'var(--text-caption-md-lh)' : 'var(--text-caption-lg-lh)',
                    }}
                >
                    {label}
                </span>
            </span>
        </div>
    )
}
