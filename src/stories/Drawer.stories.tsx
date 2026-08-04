import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { useState } from 'react'
import { Drawer } from '@/components/ui/Drawer'
import { NewCampaignDrawer } from '@/components/automation/NewCampaignDrawer'

const meta: Meta = {
    title: 'Design System/Drawer',
    parameters: { layout: 'fullscreen' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', minHeight: '100vh', background: '#fbfaff', position: 'relative' }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj

// ─── Drawer ───────────────────────────────────────────────────────────────────

export const DrawerOpen: Story = {
    name: 'Drawer — open',
    render: () => (
        <Drawer open title="Test drawer" onClose={() => {}}>
            <p style={{ color: '#2e2a41', margin: 0 }}>Drawer content renders here.</p>
        </Drawer>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        await expect(canvas.getByText('Test drawer')).toBeInTheDocument()
        await expect(canvas.getByText('Drawer content renders here.')).toBeInTheDocument()
        await expect(canvas.getByRole('button', { name: /close/i })).toBeInTheDocument()
    },
}

export const DrawerClosed: Story = {
    name: 'Drawer — closed (off-screen)',
    render: () => (
        <Drawer open={false} title="Hidden drawer" onClose={() => {}}>
            <p style={{ color: '#2e2a41', margin: 0 }}>This content is off-screen.</p>
        </Drawer>
    ),
    play: async ({ canvasElement }) => {
        const panel = canvasElement.querySelector('[data-drawer-panel]') as HTMLElement
        await expect(panel).toBeTruthy()
        await expect(panel.style.transform).toBe('translateX(100%)')
    },
}

export const DrawerCloseButton: Story = {
    name: 'Interaction: close button fires onClose',
    render: () => {
        const [open, setOpen] = useState(true)
        return (
            <>
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    style={{ margin: 24, padding: '8px 16px', background: '#7b61ff', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontFamily: '"Google Sans Flex", sans-serif' }}
                >
                    Re-open
                </button>
                <Drawer open={open} title="Closeable drawer" onClose={() => setOpen(false)}>
                    <p style={{ color: '#2e2a41', margin: 0 }}>Click × to close.</p>
                </Drawer>
            </>
        )
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        const panel = canvasElement.querySelector('[data-drawer-panel]') as HTMLElement

        await expect(panel.style.transform).toBe('translateX(0px)')
        await userEvent.click(canvas.getByRole('button', { name: /close/i }))
        await expect(panel.style.transform).toBe('translateX(100%)')
    },
}

// ─── NewCampaignDrawer ────────────────────────────────────────────────────────

export const NewCampaignDrawerOpen: Story = {
    name: 'NewCampaignDrawer — templates',
    render: () => (
        <NewCampaignDrawer open onClose={() => {}} onSelectTemplate={() => {}} />
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        await expect(canvas.getByText('Automation templates')).toBeInTheDocument()
        await expect(canvas.getByText('Connect and follow-up with a message')).toBeInTheDocument()
        await expect(canvas.getByText('Create automation from scratch')).toBeInTheDocument()
        await expect(canvas.getAllByText('Start')).toHaveLength(2)
    },
}

export const NewCampaignTemplateClick: Story = {
    name: 'Interaction: selecting a template',
    render: () => {
        const [selected, setSelected] = useState<string | null>(null)
        return (
            <div>
                {selected && (
                    <p data-testid="result" style={{ margin: 24, color: '#2e2a41', fontFamily: '"Google Sans Flex", sans-serif' }}>
                        Selected: {selected}
                    </p>
                )}
                <NewCampaignDrawer
                    open
                    onClose={() => {}}
                    onSelectTemplate={(id) => setSelected(id)}
                />
            </div>
        )
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        await userEvent.click(canvas.getByRole('button', { name: /connect and follow-up/i }))
        await expect(canvas.getByTestId('result')).toHaveTextContent('connect-followup')
    },
}
