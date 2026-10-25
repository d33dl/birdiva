import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Note } from '@/components/ui/Note'

const meta: Meta<typeof Note> = {
    title: 'Design System/Note',
    component: Note,
    parameters: { layout: 'padded' },
    argTypes: {
        tone: { control: 'radio', options: ['muted', 'info', 'success', 'warning', 'error'] },
        icon: { control: 'text' },
        live: { control: 'boolean' },
    },
    args: { tone: 'muted', children: 'Free preview. No credit card.' },
}
export default meta
type Story = StoryObj<typeof Note>

export const Default: Story = {}

export const Tones: Story = {
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 520 }}>
            <Note tone="muted">Your deck stays private.</Note>
            <Note tone="info" icon="attach_file">
                Attach your pitch deck for a sharper read.
            </Note>
            <Note tone="success">20 countries in scope across 1 location.</Note>
            <Note tone="warning">We couldn&apos;t reach acme.com. Check the spelling.</Note>
            <Note tone="error">.txt isn&apos;t supported — upload a PDF, PPT, PPTX, or Keynote file.</Note>
        </div>
    ),
}

export const WithEmphasis: Story = {
    render: () => (
        <Note tone="info" icon="category">
            Industries detected: <strong>Automotive, Financial Services</strong> — refine these in
            Target settings afterwards.
        </Note>
    ),
}
