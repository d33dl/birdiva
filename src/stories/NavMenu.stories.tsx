import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { NavMenu, NavMenuCard } from '@/components/ui/NavMenu'
import { Link } from '@/components/ui/Link'

const meta: Meta<typeof NavMenu> = {
    title: 'Design System/NavMenu',
    component: NavMenu,
    parameters: { layout: 'fullscreen' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: '24px 40px 420px', display: 'flex', justifyContent: 'center' }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj<typeof NavMenu>

const Preview = ({ lines }: { lines: string[] }) => (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {lines.map(l => (
            <span key={l} style={{ fontSize: 12, color: '#2e2a41', background: '#fff', border: '1px solid #e9e5ff', borderRadius: 6, padding: '6px 8px' }}>{l}</span>
        ))}
    </span>
)

const cards = (
    <>
        <NavMenuCard href="#founders" eyebrow="For founders" title="GTM to first leads" description="Generate your go-to-market and launch campaigns automatically." preview={<Preview lines={['GTM generated', 'Campaign live', 'First replies in']} />} />
        <NavMenuCard href="#agencies" eyebrow="For sales agencies" title="A GTM for every pitch" description="Walk into client meetings with the research done." preview={<Preview lines={['Client A — ready', 'Client B — ready', 'Client C — generating']} />} />
    </>
)

/** Hover or click the trigger. */
export const Closed: Story = {
    render: () => <NavMenu label="Solutions">{cards}</NavMenu>,
}

export const Open: Story = {
    render: () => <NavMenu label="Solutions" defaultOpen>{cards}</NavMenu>,
}

export const WithFooter: Story = {
    render: () => (
        <NavMenu label="Solutions" defaultOpen footer={<Link href="#all">See all solutions</Link>}>
            {cards}
        </NavMenu>
    ),
}

export const SingleCard: Story = {
    render: () => (
        <NavMenu label="Resources" defaultOpen>
            <NavMenuCard href="#guide" eyebrow="Guide" title="Outbound playbook" description="How to build your first outbound motion." />
        </NavMenu>
    ),
}
