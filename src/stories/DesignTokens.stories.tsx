import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { tokens } from '@/lib/design-tokens/tokens'
import { Icon } from '@/components/ui/Icon'

const meta: Meta = {
    title: 'Design System/Tokens',
    parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj

// ─── Colors ──────────────────────────────────────────────────────────────────

function ColorSwatch({ name, value }: { name: string; value: string }) {
    return (
        <div className="flex flex-col gap-2">
            <div
                className="w-full h-12 rounded-lg border border-[var(--color-border-secondary)]"
                style={{ background: value }}
            />
            <p className="text-[11px] font-medium text-[var(--color-text-primary)] leading-tight">{name}</p>
            <p className="text-[11px] text-[var(--color-text-placeholder)]">{value}</p>
        </div>
    )
}

function ColorGroup({ title, colors }: { title: string; colors: Record<string, string> }) {
    return (
        <div className="mb-8">
            <h3 className="text-[13px] font-medium text-[var(--color-text-placeholder)] uppercase tracking-wider mb-4">
                {title}
            </h3>
            <div className="grid grid-cols-4 gap-4">
                {Object.entries(colors).map(([name, value]) => (
                    <ColorSwatch key={name} name={name} value={value} />
                ))}
            </div>
        </div>
    )
}

export const Colors: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}>
            <h2 className="text-[20px] font-medium text-[var(--color-text-primary)] mb-8">Colors</h2>
            <ColorGroup title="Brand" colors={{ brand: tokens.colors.brand, brandLight: tokens.colors.brandLight, white: tokens.colors.white, dark: tokens.colors.dark }} />
            <ColorGroup title="Background" colors={tokens.colors.bg} />
            <ColorGroup title="Text" colors={tokens.colors.text} />
            <ColorGroup title="Border" colors={tokens.colors.border} />
            <ColorGroup title="Icon" colors={tokens.colors.icon} />
            <ColorGroup title="Button" colors={tokens.colors.btn} />
        </div>
    ),
}

// ─── Spacing ─────────────────────────────────────────────────────────────────

export const Spacing: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}>
            <h2 className="text-[20px] font-medium text-[var(--color-text-primary)] mb-8">Spacing</h2>
            <div className="flex flex-col gap-4">
                {Object.entries(tokens.spacing).map(([name, value]) => (
                    <div key={name} className="flex items-center gap-4">
                        <span className="w-16 text-[13px] text-[var(--color-text-placeholder)]">{name}</span>
                        <div
                            className="h-6 rounded bg-[var(--color-brand)] opacity-60"
                            style={{ width: value }}
                        />
                        <span className="text-[13px] text-[var(--color-text-primary)]">{value}</span>
                    </div>
                ))}
            </div>
        </div>
    ),
}

// ─── Typography ───────────────────────────────────────────────────────────────

const typeScale: { group: string; name: string; style: { size: string; weight: string; lineHeight: string }; text: string }[] = [
    { group: 'Headings', name: 'headings/h1', style: tokens.typography.headings.h1, text: 'Heading 1 — 38px Medium' },
    { group: 'Headings', name: 'headings/h2', style: tokens.typography.headings.h2, text: 'Heading 2 — 32px Medium' },
    { group: 'Headings', name: 'headings/h3', style: tokens.typography.headings.h3, text: 'Heading 3 — 26px Medium' },
    { group: 'Headings', name: 'headings/h4', style: tokens.typography.headings.h4, text: 'Heading 4 — 22px Bold' },
    { group: 'Headings', name: 'headings/h5', style: tokens.typography.headings.h5, text: 'Heading 5 — 18px Bold' },
    { group: 'Body', name: 'body/headline', style: tokens.typography.body.headline, text: 'Body Headline — 18px Regular' },
    { group: 'Body', name: 'body/default', style: tokens.typography.body.default, text: 'Body Default — the quick brown fox jumps over the lazy dog' },
    { group: 'Body', name: 'body/selected', style: tokens.typography.body.selected, text: 'Body Selected — the quick brown fox jumps over the lazy dog' },
    { group: 'Body', name: 'body/accent', style: tokens.typography.body.accent, text: 'Body Accent or Bold — 15px Bold' },
    { group: 'Body', name: 'body/content', style: tokens.typography.body.content, text: 'Body Content — 14px Regular' },
    { group: 'Button', name: 'button/md', style: tokens.typography.button.md, text: 'Button Medium — 15px' },
    { group: 'Button', name: 'button/sm', style: tokens.typography.button.sm, text: 'Button Small — 14px' },
    { group: 'Captions', name: 'captions/lg', style: tokens.typography.captions.lg, text: 'Caption Large — helper text, labels' },
    { group: 'Captions', name: 'captions/md', style: tokens.typography.captions.md, text: 'Caption Medium — secondary labels' },
    { group: 'Captions', name: 'captions/sm', style: tokens.typography.captions.sm, text: 'Caption Small — timestamps, metadata' },
]

const groups = ['Headings', 'Body', 'Button', 'Captions'] as const

export const Typography: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', maxWidth: 860 }}>
            <h2 className="text-[20px] font-medium text-[var(--color-text-primary)] mb-8">Typography</h2>
            {groups.map(group => (
                <div key={group} className="mb-10">
                    <h3 className="text-[11px] font-medium text-[var(--color-text-placeholder)] uppercase tracking-wider mb-4">
                        {group}
                    </h3>
                    <div className="flex flex-col border-t border-[var(--color-border-secondary)]">
                        {typeScale.filter(t => t.group === group).map(({ name, style, text }) => (
                            <div key={name} className="flex items-baseline gap-6 py-4 border-b border-[var(--color-border-secondary)]">
                                <span className="w-36 shrink-0 text-[11px] text-[var(--color-text-placeholder)]">{name}</span>
                                <span
                                    className="text-[var(--color-text-primary)] flex-1"
                                    style={{ fontSize: style.size, fontWeight: style.weight, lineHeight: style.lineHeight }}
                                >
                                    {text}
                                </span>
                                <span className="text-[11px] text-[var(--color-text-placeholder)] shrink-0 tabular-nums">
                                    {style.size} / {style.lineHeight} / {style.weight}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    ),
}

// ─── Icons ────────────────────────────────────────────────────────────────────

const iconGroups: Record<string, string[]> = {
    'Navigation': ['dashboard', 'analytics', 'settings', 'menu', 'close', 'arrow_back', 'arrow_forward', 'chevron_right', 'chevron_left', 'expand_more'],
    'Actions': ['send', 'edit', 'delete', 'add', 'remove', 'search', 'filter_list', 'more_horiz', 'more_vert', 'refresh', 'download', 'upload'],
    'LinkedIn / Automation': ['person_add', 'people', 'connect_without_contact', 'forum', 'thumb_up', 'follow_the_signs', 'play_arrow', 'pause', 'stop', 'schedule'],
    'Status': ['check_circle', 'error', 'warning', 'info', 'pending', 'block', 'done', 'done_all', 'hourglass_empty'],
    'Campaign': ['campaign', 'bolt', 'hub', 'account_tree', 'route', 'label', 'flag', 'star', 'bookmark'],
}

export const Icons: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}>
            <h2 className="text-[20px] font-medium text-[var(--color-text-primary)] mb-2">Icons</h2>
            <p className="text-[13px] text-[var(--color-text-placeholder)] mb-8">
                Google Material Symbols Rounded — hover for name
            </p>
            {Object.entries(iconGroups).map(([group, icons]) => (
                <div key={group} className="mb-8">
                    <h3 className="text-[13px] font-medium text-[var(--color-text-placeholder)] uppercase tracking-wider mb-4">
                        {group}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {icons.map((name) => (
                            <div
                                key={name}
                                title={name}
                                className="flex flex-col items-center gap-2 p-3 rounded-lg border border-[var(--color-border-secondary)] hover:border-[var(--color-border-focus)] hover:bg-[var(--color-bg-primary)] transition-colors cursor-default w-[88px]"
                            >
                                <Icon name={name} size={24} className="text-[var(--color-text-primary)]" />
                                <span className="text-[10px] text-[var(--color-text-placeholder)] text-center leading-tight break-all">
                                    {name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    ),
}

// ─── Shadows ─────────────────────────────────────────────────────────────────

export const Shadows: Story = {
    render: () => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif' }}>
            <h2 className="text-[20px] font-medium text-[var(--color-text-primary)] mb-8">Shadows / Elevation</h2>
            <div className="flex gap-12">
                {Object.entries(tokens.shadows).map(([name, value]) => (
                    <div key={name} className="flex flex-col items-center gap-4">
                        <div
                            className="w-32 h-32 rounded-xl bg-[var(--color-bg-secondary)]"
                            style={{ boxShadow: value }}
                        />
                        <p className="text-[13px] font-medium text-[var(--color-text-primary)]">{name}</p>
                        <p className="text-[11px] text-[var(--color-text-placeholder)] text-center max-w-[160px]">{value}</p>
                    </div>
                ))}
            </div>
        </div>
    ),
}
