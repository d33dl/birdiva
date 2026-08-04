'use client'

import {
    AreaChart as ReAreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts'

export interface AreaChartSeries {
    key: string
    label?: string
    color?: string
    dashed?: boolean
}

interface AreaChartProps {
    data: Record<string, unknown>[]
    series: AreaChartSeries[]
    xKey: string
    height?: number
    showGrid?: boolean
    showLegend?: boolean
    smooth?: boolean
    stacked?: boolean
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

export function AreaChart({
    data,
    series,
    xKey,
    height = 320,
    showGrid = true,
    showLegend = true,
    smooth = true,
    stacked = false,
    className = '',
}: AreaChartProps) {
    return (
        <div className={className} style={{ width: '100%', height, fontFamily: '"Google Sans Flex", sans-serif', paddingTop: 'var(--spacing-l)' }}>
            <ResponsiveContainer width="100%" height="100%">
                <ReAreaChart data={data}>
                    <defs>
                        {series.map((s, i) => {
                            const color = s.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]
                            return (
                                <linearGradient key={s.key} id={`gradient-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                                </linearGradient>
                            )
                        })}
                    </defs>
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
                    {series.map((s, i) => {
                        const color = s.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]
                        return (
                            <Area
                                key={s.key}
                                type={smooth ? 'monotone' : 'linear'}
                                dataKey={s.key}
                                name={s.label ?? s.key}
                                stroke={color}
                                strokeWidth={2}
                                strokeDasharray={s.dashed ? '5 4' : undefined}
                                fill={`url(#gradient-${s.key})`}
                                stackId={stacked ? 'stack' : undefined}
                                dot={false}
                                activeDot={{ r: 4, strokeWidth: 0 }}
                            />
                        )
                    })}
                </ReAreaChart>
            </ResponsiveContainer>
        </div>
    )
}
