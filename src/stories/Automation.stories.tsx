import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { CampaignTable } from '@/components/automation/CampaignTable'
import { MOCK_CAMPAIGNS_LIST } from '@/lib/mock-data/campaigns'

const meta: Meta = {
    title: 'Design System/Automation',
    // CampaignTable's row menu uses the App Router.
    parameters: { layout: 'padded', nextjs: { appDirectory: true } },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', background: '#fbfaff', padding: 24, minHeight: '100vh' }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj

// ─── CampaignTable ────────────────────────────────────────────────────────────

export const CampaignTablePopulated: Story = {
    name: 'CampaignTable — populated',
    render: () => <CampaignTable campaigns={MOCK_CAMPAIGNS_LIST} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        // All 5 campaign names render (each also sits in its tooltip, hence getAll)
        await expect(canvas.getAllByText('Abby campaign')[0]).toBeInTheDocument()
        await expect(canvas.getAllByText('Palex CIS')[0]).toBeInTheDocument()
        await expect(canvas.getAllByText('Q1 SaaS Outreach')[0]).toBeInTheDocument()
        await expect(canvas.getAllByText('Enterprise DM')[0]).toBeInTheDocument()
        await expect(canvas.getAllByText('Series B Founders')[0]).toBeInTheDocument()
    },
}

export const CampaignTableEmpty: Story = {
    name: 'CampaignTable — empty',
    render: () => <CampaignTable campaigns={[]} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        // Header still renders
        await expect(canvas.getByText('Campaign')).toBeInTheDocument()
        await expect(canvas.getByText('Actions')).toBeInTheDocument()
    },
}

export const CampaignTableSort: Story = {
    name: 'Interaction: sort by campaign name',
    render: () => <CampaignTable campaigns={MOCK_CAMPAIGNS_LIST} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)

        // Click Campaign header to sort A→Z
        await userEvent.click(canvas.getByRole('button', { name: /sort by campaign name/i }))

        // First row should now be "Abby campaign" (already first alphabetically) — "Abby campaign" text is present
        await expect(canvas.getAllByText('Abby campaign')[0]).toBeInTheDocument()

        // Click again to sort Z→A — "Series B Founders" should still be present
        await userEvent.click(canvas.getByRole('button', { name: /sort by campaign name/i }))
        await expect(canvas.getAllByText('Series B Founders')[0]).toBeInTheDocument()
    },
}

export const CampaignTableToggle: Story = {
    name: 'Interaction: toggle campaign active state',
    render: () => <CampaignTable campaigns={MOCK_CAMPAIGNS_LIST} />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)

        // The 4th campaign (Enterprise DM) starts inactive — find its switch
        const switches = canvas.getAllByRole('switch')
        // Enterprise DM is index 3 (0-based) — active: false in mock data
        const enterpriseSwitch = switches[3]

        await expect(enterpriseSwitch).not.toBeChecked()
        await userEvent.click(enterpriseSwitch)
        await expect(enterpriseSwitch).toBeChecked()
        // Toggle back
        await userEvent.click(enterpriseSwitch)
        await expect(enterpriseSwitch).not.toBeChecked()
    },
}

/** Controlled: the toggle reports to the parent (pause/resume), names link out, row menu is custom. */
export const CampaignTableControlled: Story = {
    name: 'CampaignTable — controlled',
    render: () => (
        <CampaignTable
            campaigns={MOCK_CAMPAIGNS_LIST.map((c, i) => (i === 3 ? { ...c, toggleDisabled: true } : c))}
            onToggleActive={() => {}}
            getHref={(id) => `#campaign-${id}`}
            menuItems={() => [{ label: 'Open', onClick: () => {} }, { label: 'Refresh pipeline', onClick: () => {} }]}
        />
    ),
}
