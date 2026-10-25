import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { StickySectionNav } from '@/components/ui/StickySectionNav'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

const SECTIONS = [
    { key: 'product', label: 'Product & Competitive' },
    { key: 'geography', label: 'Geography' },
    { key: 'segment', label: 'Segment' },
    { key: 'industries', label: 'Industry targets' },
    { key: 'icp', label: 'ICP' },
    { key: 'signals', label: 'Buying signals' },
]

const meta: Meta<typeof StickySectionNav> = {
    title: 'Design System/StickySectionNav',
    component: StickySectionNav,
    parameters: { layout: 'fullscreen' },
    argTypes: { visible: { control: 'boolean' } },
    args: { sections: SECTIONS, visible: true },
    decorators: [
        (Story) => (
            <div style={{ position: 'relative', height: 160, background: '#fbfaff' }}>
                <Story />
            </div>
        ),
    ],
}
export default meta
type Story = StoryObj<typeof StickySectionNav>

export const WithLeading: Story = {
    render: (args) => {
        const [active, setActive] = useState('geography')
        return (
            <StickySectionNav
                {...args}
                activeKey={active}
                onSelect={setActive}
                onScrollTop={() => {}}
                leading={
                    <>
                        <span className="ui-sticky-nav-mark">NB</span>
                        <span className="ui-sticky-nav-title">Northwind Bank</span>
                    </>
                }
            />
        )
    },
}

export const WithActions: Story = {
    render: (args) => {
        const [active, setActive] = useState('product')
        return (
            <StickySectionNav
                {...args}
                activeKey={active}
                onSelect={setActive}
                leading={<span className="ui-sticky-nav-title">Target settings</span>}
                actions={
                    <Button variant="primary" size="sm">
                        <Icon name="auto_mode" size={16} />
                        Regenerate
                    </Button>
                }
            />
        )
    },
}

export const Hidden: Story = {
    args: { visible: false },
    render: (args) => <StickySectionNav {...args} activeKey="product" onSelect={() => {}} />,
}
