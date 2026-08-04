import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { TableNum, TableRateBadge, TABLE_BORDER, TABLE_ROW_HEIGHT } from '@/components/ui/TablePrimitives'

const meta: Meta = {
    title: 'Design System/TablePrimitives',
    parameters: { layout: 'centered' },
    decorators: [(Story) => (
        <div style={{ fontFamily: '"Google Sans Flex", sans-serif', padding: '40px 24px' }}>
            <Story />
        </div>
    )],
}
export default meta
type Story = StoryObj

// ─── TableNum ─────────────────────────────────────────────────────────────────

export const Num: Story = {
    name: 'TableNum',
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <TableNum value={0} />
            <TableNum value={286} />
            <TableNum value={4569} />
            <TableNum value={1000000} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        await expect(canvas.getByText('0')).toBeInTheDocument()
        await expect(canvas.getByText('286')).toBeInTheDocument()
        await expect(canvas.getByText('4,569')).toBeInTheDocument()
        await expect(canvas.getByText('1,000,000')).toBeInTheDocument()
    },
}

// ─── TableRateBadge ───────────────────────────────────────────────────────────

export const RateBadge: Story = {
    name: 'TableRateBadge',
    render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <TableRateBadge rate={0.48} />
                <span style={{ fontSize: 11, color: '#7e7c8b' }}>48% — green (≥ 20%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <TableRateBadge rate={0.20} />
                <span style={{ fontSize: 11, color: '#7e7c8b' }}>20% — green (threshold)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <TableRateBadge rate={0.12} />
                <span style={{ fontSize: 11, color: '#7e7c8b' }}>12% — yellow (&lt; 20%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <TableRateBadge rate={0.041} />
                <span style={{ fontSize: 11, color: '#7e7c8b' }}>4.1% — yellow</span>
            </div>
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)

        const badge48 = canvas.getByText('48%')
        await expect(badge48).toBeInTheDocument()
        await expect(badge48).toHaveStyle({ backgroundColor: 'rgba(65,219,182,0.1)' })

        const badge20 = canvas.getByText('20%')
        await expect(badge20).toBeInTheDocument()
        await expect(badge20).toHaveStyle({ backgroundColor: 'rgba(65,219,182,0.1)' })

        const badge12 = canvas.getByText('12%')
        await expect(badge12).toBeInTheDocument()
        await expect(badge12).toHaveStyle({ backgroundColor: 'rgba(255,206,111,0.1)' })

        const badge41 = canvas.getByText('4.1%')
        await expect(badge41).toBeInTheDocument()
        await expect(badge41).toHaveStyle({ backgroundColor: 'rgba(255,206,111,0.1)' })
    },
}

// ─── Row preview (TableNum + TableRateBadge together) ─────────────────────────

export const RowPreview: Story = {
    name: 'Row preview',
    render: () => (
        <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 8,
            overflow: 'hidden',
            width: 560,
            border: TABLE_BORDER,
        }}>
            {/* Header */}
            <div style={{ display: 'flex', height: TABLE_ROW_HEIGHT, alignItems: 'center', borderBottom: TABLE_BORDER, padding: '0 20px', gap: 8 }}>
                {['Sent', 'Connected', 'Conversion'].map(h => (
                    <span key={h} style={{ flex: 1, fontSize: 'var(--text-caption-lg-size)', color: '#2e2a41' }}>{h}</span>
                ))}
            </div>
            {/* High-rate row */}
            <div style={{ display: 'flex', height: TABLE_ROW_HEIGHT, alignItems: 'center', padding: '0 20px', gap: 8 }}>
                <div style={{ flex: 1 }}><TableNum value={412} /></div>
                <div style={{ flex: 1 }}><TableNum value={198} /></div>
                <div style={{ flex: 1 }}><TableRateBadge rate={0.48} /></div>
            </div>
            {/* Low-rate row */}
            <div style={{ display: 'flex', height: TABLE_ROW_HEIGHT, alignItems: 'center', padding: '0 20px', gap: 8, borderTop: TABLE_BORDER }}>
                <div style={{ flex: 1 }}><TableNum value={286} /></div>
                <div style={{ flex: 1 }}><TableNum value={286} /></div>
                <div style={{ flex: 1 }}><TableRateBadge rate={0.04} /></div>
            </div>
        </div>
    ),
    parameters: { layout: 'padded' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement)
        await expect(canvas.getByText('412')).toBeInTheDocument()
        await expect(canvas.getByText('198')).toBeInTheDocument()
        await expect(canvas.getByText('286')).toBeInTheDocument()
        // 48% badge is green
        await expect(canvas.getByText('48%')).toHaveStyle({ backgroundColor: 'rgba(65,219,182,0.1)' })
        // 4% badge is yellow
        await expect(canvas.getByText('4%')).toHaveStyle({ backgroundColor: 'rgba(255,206,111,0.1)' })
    },
}
