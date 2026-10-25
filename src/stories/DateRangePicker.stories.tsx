import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { DateRangePicker } from '@/components/ui/DateRangePicker'
import type { DateRange } from '@/types/dashboard'

const meta: Meta<typeof DateRangePicker> = {
    title: 'Design System/DateRangePicker',
    component: DateRangePicker,
    parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof DateRangePicker>

function daysAgo(n: number): Date {
    const d = new Date()
    d.setDate(d.getDate() - n)
    return d
}

export const Default: Story = {
    render: () => {
        const [range, setRange] = useState<DateRange>({
            preset: 'last30',
            from: daysAgo(30),
            to: new Date(),
        })
        return (
            <div style={{ width: 420, minHeight: 420 }}>
                <DateRangePicker value={range} onChange={setRange} />
                <p style={{ marginTop: 12, fontSize: 12, color: '#7e7c8b' }}>
                    {range.preset}: {range.from.toDateString()} → {range.to.toDateString()}
                </p>
            </div>
        )
    },
}
