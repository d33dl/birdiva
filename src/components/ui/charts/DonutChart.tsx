'use client'

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts'

export interface DonutChartItem {
    label: string
    value: number
    color?: string
}

interface DonutChartProps {
    data: DonutChartItem[]
    height?: number
    innerRadius?: number
    outerRadius?: number
    showLegend?: boolean
    centerLabel?: string
    centerValue?: string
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

function ChartTooltip({ active, payload }: { active?: boolean; payload?: any[] }) {
    if (!active || !payload?.length) return null
    const entry = payload[0]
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: entry.payload.color, flexShrink: 0 }} />
                <span style={{ fontSize: 'var(--text-body-default-size)', color: '#2e2a41' }}>
                    {entry.name}:
                </span>
                <span style={{ fontSize: 'var(--text-body-default-size)', fontWeight: 'var(--text-body-selected-weight)', color: '#2e2a41' }}>
                    {entry.value?.toLocaleString()}
                </span>
            </div>
        </div>
    )
}

export function DonutChart({
    data,
    height = 320,
    innerRadius = 60,
    outerRadius = 100,
    showLegend = true,
    centerLabel,
    centerValue,
    className = '',
}: DonutChartProps) {
    const items = data.map((d, i) => ({
        ...d,
        color: d.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
    }))

    return (
        <div className={className} style={{ width: '100%', height, fontFamily: '"Google Sans Flex", sans-serif', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={items}
                        cx="50%"
                        cy="50%"
                        innerRadius={innerRadius}
                        outerRadius={outerRadius}
                        dataKey="value"
                        nameKey="label"
                        paddingAngle={2}
                        strokeWidth={0}
                    >
                        {items.map((entry, i) => (
                            <Cell key={i} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<ChartTooltip />} />
                    {showLegend && (
                        <Legend
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => (
                                <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#2e2a41', fontFamily: '"Google Sans Flex", sans-serif' }}>
                                    {value}
                                </span>
                            )}
                        />
                    )}
                </PieChart>
            </ResponsiveContainer>

            {/* Center label overlay */}
            {(centerLabel || centerValue) && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: showLegend ? 'translate(-50%, -65%)' : 'translate(-50%, -50%)',
                        textAlign: 'center',
                        pointerEvents: 'none',
                    }}
                >
                    {centerValue && (
                        <p style={{ fontSize: 'var(--text-h4-size)', fontWeight: 'var(--text-h4-weight)', lineHeight: 'var(--text-h4-lh)', color: '#2e2a41', margin: 0 }}>
                            {centerValue}
                        </p>
                    )}
                    {centerLabel && (
                        <p style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', margin: 0 }}>
                            {centerLabel}
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}
