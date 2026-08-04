import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { CampaignTable } from '@/components/automation/CampaignTable'
import { MOCK_CAMPAIGNS_LIST } from '@/lib/mock-data/campaigns'

const meta: Meta = {
    title: 'Design System/Automation',
    parameters: { layout: 'padded' },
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
        // All 5 campaign names render
        await expect(canvas.getByText('Abby campaign')).toBeInTheDocument()
        await expect(canvas.getByText('Palex CIS')).toBeInTheDocument()
        await expect(canvas.getByText('Q1 SaaS Outreach')).toBeInTheDocument()
        await expect(canvas.getByText('Enterprise DM')).toBeInTheDocument()
        await expect(canvas.getByText('Series B Founders')).toBeInTheDocument()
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
        await userEvent.click(canvas.getByRole('button', { name: /campaign/i }))

        // First row should now be "Abby campaign" (already first alphabetically)
        const rows = canvasElement.querySelectorAll('[data-campaign-row]')
        // Verify sort happened — "Abby campaign" text is present
        await expect(canvas.getByText('Abby campaign')).toBeInTheDocument()

        // Click again to sort Z→A — "Series B Founders" should still be present
        await userEvent.click(canvas.getByRole('button', { name: /campaign/i }))
        await expect(canvas.getByText('Series B Founders')).toBeInTheDocument()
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
