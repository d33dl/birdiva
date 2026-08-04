'use client'

import {
    LineChart as ReLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts'

export interface LineChartSeries {
    key: string
    label?: string
    color?: string
    dashed?: boolean
}

interface LineChartProps {
    data: Record<string, unknown>[]
    series: LineChartSeries[]
    xKey: string
    height?: number
    showGrid?: boolean
    showLegend?: boolean
    smooth?: boolean
    className?: string
}

const DEFAULT_COLORS = [
    '#7b61ff',
    '#41dbb6',
    '#ffce6f',
    '#ff6f9a',
    '#7bacc8',
    '#c7bfe9',
]

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
    if (!active || !payload?.length) return null
    return (
        <div
            style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e9e5ff',
                borderRadius: 8,
                padding: '10px 14px',
                fontFamily: '"Google Sans Flex", sans-serif',
                boxShadow: '0 4px 12px 0 #0000001f',
            }}
        >
            <p style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', marginBottom: 6 }}>
                {label}
            </p>
            {payload.map(entry => (
                <div key={entry.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: entry.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 'var(--text-body-default-size)', color: '#2e2a41' }}>
                        {entry.name ?? entry.dataKey}:
                    </span>
                    <span style={{ fontSize: 'var(--text-body-default-size)', fontWeight: 'var(--text-body-selected-weight)', color: '#2e2a41' }}>
                        {entry.value?.toLocaleString()}
                    </span>
                </div>
            ))}
        </div>
    )
}

export function LineChart({
    data,
    series,
    xKey,
    height = 320,
    showGrid = true,
    showLegend = true,
    smooth = true,
    className = '',
}: LineChartProps) {
    return (
        <div className={className} style={{ width: '100%', height, fontFamily: '"Google Sans Flex", sans-serif' }}>
            <ResponsiveContainer width="100%" height="100%">
                <ReLineChart data={data}>
                    {showGrid && (
                        <CartesianGrid vertical={false} stroke="#e9e5ff" strokeDasharray="0" />
                    )}
                    <XAxis
                        dataKey={xKey}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 'var(--text-caption-lg-size)' as never, fill: '#7e7c8b', fontFamily: '"Google Sans Flex", sans-serif' }}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 'var(--text-caption-lg-size)' as never, fill: '#7e7c8b', fontFamily: '"Google Sans Flex", sans-serif' }}
                        width={40}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    {showLegend && (
                        <Legend
                            iconType="circle"
                            iconSize={8}
                            wrapperStyle={{ fontSize: 'var(--text-caption-lg-size)', fontFamily: '"Google Sans Flex", sans-serif', color: '#2e2a41', paddingTop: 16 }}
                        />
                    )}
                    {series.map((s, i) => (
                        <Line
                            key={s.key}
                            type={smooth ? 'monotone' : 'linear'}
                            dataKey={s.key}
                            name={s.label ?? s.key}
                            stroke={s.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]}
                            strokeWidth={2}
                            strokeDasharray={s.dashed ? '5 4' : undefined}
                            dot={false}
                            activeDot={{ r: 4, strokeWidth: 0 }}
                        />
                    ))}
                </ReLineChart>
            </ResponsiveContainer>
        </div>
    )
}
