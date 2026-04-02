import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Sidebar } from '@/components/ui/Sidebar'
import { LowerMenu } from '@/components/ui/LowerMenu'
import { FolderNavItem } from '@/components/ui/FolderNavItem'

const meta: Meta = {
    title: 'Design System/Sidebar',
    parameters: { layout: 'fullscreen' },
    decorators: [(Story) => <div style={{ fontFamily: 'Commissioner, sans-serif', height: '100vh', display: 'flex' }}><Story /></div>],
}
export default meta
type Story = StoryObj

// ─── Default variant ──────────────────────────────────────────────────────────

export const Free: Story = {
    render: () => <Sidebar accountType="free" userName="Fura" model="SMB Strategist" />,
}

export const Pro: Story = {
    render: () => <Sidebar accountType="pro" userName="Fura" model="SMB Strategist" />,
}

export const WithActiveItem: Story = {
    render: () => <Sidebar accountType="pro" userName="Fura" model="SMB Strategist" activeId="company" />,
}

// ─── Automation variant ───────────────────────────────────────────────────────

export const AutomationDefault: Story = {
    render: () => (
        <Sidebar
            variant="automation"
            campaignName="Company Name"
            accountType="free"
            userName="Fura"
            activeId="dashboard"
        />
    ),
}

export const AutomationPro: Story = {
    render: () => (
        <Sidebar
            variant="automation"
            campaignName="Acme Corp"
            accountType="pro"
            userName="Fura"
            activeId="automation"
        />
    ),
}


// ─── Lower menu ───────────────────────────────────────────────────────────────

export const LowerMenuFree: Story = {
    render: () => (
        <div style={{ padding: 16, background: '#f9f8ff', width: 266 }}>
            <LowerMenu accountType="free" userName="Fura" />
        </div>
    ),
    parameters: { layout: 'centered' },
}

export const LowerMenuPro: Story = {
    render: () => (
        <div style={{ padding: 16, background: '#f9f8ff', width: 266 }}>
            <LowerMenu accountType="pro" userName="Fura" />
        </div>
    ),
    parameters: { layout: 'centered' },
}

export const LowerMenuCollapsed: Story = {
    render: () => (
        <div style={{ padding: 16, background: '#f9f8ff' }}>
            <LowerMenu accountType="free" userName="Fura" collapsed />
        </div>
    ),
    parameters: { layout: 'centered' },
}

// ─── Icon-only nav items ──────────────────────────────────────────────────────

export const FolderNavIconOnly: Story = {
    render: () => (
        <div style={{ background: '#f9f8ff', padding: 8, display: 'flex', flexDirection: 'column', gap: 2, width: 48 }}>
            <FolderNavItem label="Company folder" icon="work" iconOnly />
            <FolderNavItem label="Target" icon="my_location" iconOnly />
            <FolderNavItem label="Leads" icon="group" iconOnly active />
            <FolderNavItem label="Mail" icon="mail" iconOnly />
        </div>
    ),
    parameters: { layout: 'centered' },
}
