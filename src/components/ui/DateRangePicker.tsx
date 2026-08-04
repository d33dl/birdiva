'use client'

import { useState, useRef, useEffect } from 'react'
import { Icon } from './Icon'
import type { DateRange, DatePreset } from '@/types/dashboard'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function addDays(date: Date, days: number): Date {
    const d = new Date(date)
    d.setDate(d.getDate() + days)
    return d
}

function startOfDay(date: Date): Date {
    const d = new Date(date)
    d.setHours(0, 0, 0, 0)
    return d
}

function isSameDay(a: Date, b: Date): boolean {
    return a.toDateString() === b.toDateString()
}

function isInRange(date: Date, from: Date, to: Date): boolean {
    return date >= startOfDay(from) && date <= startOfDay(to)
}

function formatDisplay(from: Date, to: Date): string {
    const fmt = (d: Date) =>
        `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`
    return `${fmt(from)} – ${fmt(to)}`
}

function daysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate()
}

function firstDayOfMonth(year: number, month: number): number {
    // 0=Sun → remap to Mon=0
    const d = new Date(year, month, 1).getDay()
    return (d + 6) % 7
}

function presetLabel(preset: DatePreset): string {
    const labels: Record<DatePreset, string> = {
        last7: 'Last 7 days', last14: 'Last 14 days', last30: 'Last 30 days',
        last60: 'Last 60 days', last90: 'Last 90 days',
        between: 'In between', since: 'Since',
    }
    return labels[preset]
}

function presetToRange(preset: Exclude<DatePreset, 'between' | 'since'>): { from: Date; to: Date } {
    const days: Record<string, number> = { last7: 7, last14: 14, last30: 30, last60: 60, last90: 90 }
    const to = startOfDay(new Date())
    const from = startOfDay(addDays(new Date(), -days[preset]))
    return { from, to }
}

// ─── Mini calendar ────────────────────────────────────────────────────────────

const DAY_LABELS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']

interface MiniCalendarProps {
    year: number
    month: number
    from: Date | null
    to: Date | null
    hovered: Date | null
    selectionMode: 'between' | 'since'
    pickingEnd: boolean
    maxFrom: Date | null       // no date selectable after this (365-day cap)
    onDateClick: (date: Date) => void
    onDateHover: (date: Date | null) => void
}

function MiniCalendar({ year, month, from, to, hovered, selectionMode, pickingEnd, maxFrom, onDateClick, onDateHover }: MiniCalendarProps) {
    const totalDays = daysInMonth(year, month)
    const startOffset = firstDayOfMonth(year, month)

    // Compute display range end (hovered preview while choosing end)
    const displayTo = pickingEnd && hovered ? hovered : to

    const cells: (Date | null)[] = [
        ...Array(startOffset).fill(null),
        ...Array.from({ length: totalDays }, (_, i) => new Date(year, month, i + 1)),
    ]
    // pad to complete grid rows
    while (cells.length % 7 !== 0) cells.push(null)

    return (
        <div style={{ width: 224, fontFamily: '"Google Sans Flex", sans-serif' }}>
            {/* Day header */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: 4 }}>
                {DAY_LABELS.map(d => (
                    <span key={d} style={{ textAlign: 'center', fontSize: 11, color: '#7e7c8b', padding: '4px 0' }}>{d}</span>
                ))}
            </div>
            {/* Date grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px 0' }}>
                {cells.map((date, i) => {
                    if (!date) return <span key={i} />

                    const isFrom = from ? isSameDay(date, from) : false
                    const isTo = displayTo ? isSameDay(date, displayTo) : false
                    const inRange = from && displayTo ? isInRange(date, from, displayTo) : false
                    const today = isSameDay(date, new Date())
                    const isDisabled = maxFrom ? date > maxFrom : false

                    let bg = 'transparent'
                    let color = '#2e2a41'
                    let borderRadius = 4
                    let fontWeight: number | string = 400

                    if (isFrom || isTo) {
                        bg = '#7b61ff'
                        color = '#ffffff'
                        fontWeight = 500
                    } else if (inRange) {
                        bg = '#f4f2ff'
                    }
                    if (isDisabled) { color = '#c7bfe9' }

                    return (
                        <button
                            key={i}
                            type="button"
                            disabled={isDisabled}
                            onClick={() => !isDisabled && onDateClick(date)}
                            onMouseEnter={() => !isDisabled && onDateHover(date)}
                            onMouseLeave={() => onDateHover(null)}
                            style={{
                                height: 28, width: '100%', border: 'none', cursor: isDisabled ? 'default' : 'pointer',
                                backgroundColor: bg, color, borderRadius, fontWeight,
                                fontSize: 12, outline: today && !isFrom && !isTo ? '1px solid #c7bfe9' : 'none',
                                fontFamily: '"Google Sans Flex", sans-serif',
                            }}
                        >
                            {date.getDate()}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

// ─── Main component ───────────────────────────────────────────────────────────

interface DateRangePickerProps {
    value: DateRange
    onChange: (range: DateRange) => void
    className?: string
}

const PRESETS: DatePreset[] = ['last7', 'last14', 'last30', 'last60', 'last90']

export function DateRangePicker({ value, onChange, className = '' }: DateRangePickerProps) {
    const [open, setOpen] = useState(false)
    const [draft, setDraft] = useState<DateRange>(value)
    const [hovered, setHovered] = useState<Date | null>(null)
    const [pickingEnd, setPickingEnd] = useState(false)
    // Calendar view: rightMonth is the "current" month, leftMonth is previous
    const today = new Date()
    const [viewYear, setViewYear] = useState(today.getFullYear())
    const [viewMonth, setViewMonth] = useState(today.getMonth())
    const ref = useRef<HTMLDivElement>(null)

    // Close on outside click
    useEffect(() => {
        function handler(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    // Left calendar = previous month
    const leftMonth = viewMonth === 0 ? 11 : viewMonth - 1
    const leftYear = viewMonth === 0 ? viewYear - 1 : viewYear

    const maxFrom: Date | null = draft.from && (draft.preset === 'between' || draft.preset === 'since') && pickingEnd
        ? addDays(draft.from, 365)
        : null

    function handlePresetClick(preset: Exclude<DatePreset, 'between' | 'since'>) {
        const { from, to } = presetToRange(preset)
        const next: DateRange = { preset, from, to }
        setDraft(next)
        onChange(next)
        setOpen(false)
        setPickingEnd(false)
    }

    function handleModeClick(mode: 'between' | 'since') {
        setDraft(d => ({ ...d, preset: mode }))
        setPickingEnd(false)
    }

    function handleDateClick(date: Date) {
        if (draft.preset === 'since') {
            const next: DateRange = { preset: 'since', from: date, to: startOfDay(new Date()) }
            setDraft(next)
            setPickingEnd(false)
            return
        }
        // between mode
        if (!pickingEnd || !draft.from) {
            setDraft(d => ({ ...d, from: date, to: date }))
            setPickingEnd(true)
        } else {
            const [from, to] = date < draft.from ? [date, draft.from] : [draft.from, date]
            setDraft(d => ({ ...d, from, to }))
            setPickingEnd(false)
        }
    }

    function handleApply() {
        onChange(draft)
        setOpen(false)
        setPickingEnd(false)
    }

    function handleCancel() {
        setDraft(value)
        setOpen(false)
        setPickingEnd(false)
    }

    function prevMonth() {
        if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
        else setViewMonth(m => m - 1)
    }
    function nextMonth() {
        if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
        else setViewMonth(m => m + 1)
    }

    const isCustomMode = draft.preset === 'between' || draft.preset === 'since'

    return (
        <div ref={ref} style={{ position: 'relative', display: 'inline-block', fontFamily: '"Google Sans Flex", sans-serif' }} className={className}>
            {/* ── Trigger ── */}
            <button
                type="button"
                onClick={() => setOpen(o => !o)}
                style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    backgroundColor: '#ffffff', border: 'none', cursor: 'pointer',
                    borderRadius: 8, height: 48, width: 242,
                    paddingLeft: 16, paddingRight: 16,
                    fontSize: 'var(--text-body-default-size)',
                    lineHeight: 'var(--text-body-default-lh)',
                    color: '#2e2a41',
                }}
            >
                <span>{formatDisplay(value.from, value.to)}</span>
                <Icon name="calendar_month" size={24} className="text-[#2e2a41]" />
            </button>

            {/* ── Popover ── */}
            {open && (
                <div style={{
                    position: 'absolute', top: 'calc(100% + 8px)', left: 0, zIndex: 50,
                    backgroundColor: '#ffffff', borderRadius: 12,
                    boxShadow: 'var(--shadow-sm, 0 4px 12px 0 rgba(0,0,0,0.12))',
                    display: 'flex', flexDirection: 'column',
                    minWidth: 560,
                }}>
                    <div style={{ display: 'flex', gap: 0 }}>
                        {/* Left: preset list */}
                        <div style={{ width: 180, borderRight: '1px solid #e9e5ff', padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {PRESETS.map(p => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => handlePresetClick(p as Exclude<DatePreset, 'between' | 'since'>)}
                                    style={{
                                        textAlign: 'left', border: 'none', cursor: 'pointer',
                                        borderRadius: 8, padding: '8px 12px',
                                        backgroundColor: draft.preset === p ? '#f4f2ff' : 'transparent',
                                        color: '#2e2a41',
                                        fontSize: 'var(--text-caption-lg-size)',
                                        lineHeight: 'var(--text-caption-lg-lh)',
                                        fontFamily: '"Google Sans Flex", sans-serif',
                                    }}
                                >
                                    {presetLabel(p)}
                                </button>
                            ))}
                            <div style={{ height: 1, backgroundColor: '#e9e5ff', margin: '4px 0' }} />
                            {(['between', 'since'] as const).map(mode => (
                                <button
                                    key={mode}
                                    type="button"
                                    onClick={() => handleModeClick(mode)}
                                    style={{
                                        textAlign: 'left', border: 'none', cursor: 'pointer',
                                        borderRadius: 8, padding: '8px 12px',
                                        backgroundColor: draft.preset === mode ? '#f4f2ff' : 'transparent',
                                        color: '#2e2a41',
                                        fontSize: 'var(--text-caption-lg-size)',
                                        lineHeight: 'var(--text-caption-lg-lh)',
                                        fontFamily: '"Google Sans Flex", sans-serif',
                                    }}
                                >
                                    {presetLabel(mode)}
                                </button>
                            ))}
                        </div>

                        {/* Right: dual calendar */}
                        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {/* Instruction */}
                            {isCustomMode && (
                                <p style={{ fontSize: 11, color: '#7e7c8b', margin: 0 }}>
                                    {draft.preset === 'since'
                                        ? 'Pick a start date — range will run to today'
                                        : pickingEnd ? 'Now pick the end date' : 'Pick the start date'}
                                </p>
                            )}
                            {/* Month nav header */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <button type="button" onClick={prevMonth} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                    <Icon name="chevron_left" size={20} className="text-[#2e2a41]" />
                                </button>
                                <div style={{ display: 'flex', gap: 48 }}>
                                    <span style={{ fontSize: 13, fontWeight: 500, color: '#2e2a41', width: 224, textAlign: 'center' }}>
                                        {MONTH_NAMES[leftMonth]} {leftYear}
                                    </span>
                                    <span style={{ fontSize: 13, fontWeight: 500, color: '#2e2a41', width: 224, textAlign: 'center' }}>
                                        {MONTH_NAMES[viewMonth]} {viewYear}
                                    </span>
                                </div>
                                <button type="button" onClick={nextMonth} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                    <Icon name="chevron_right" size={20} className="text-[#2e2a41]" />
                                </button>
                            </div>
                            {/* Two calendars side by side */}
                            <div style={{ display: 'flex', gap: 24 }}>
                                <MiniCalendar
                                    year={leftYear} month={leftMonth}
                                    from={draft.from} to={draft.to}
                                    hovered={hovered} selectionMode={draft.preset === 'since' ? 'since' : 'between'}
                                    pickingEnd={pickingEnd} maxFrom={maxFrom}
                                    onDateClick={handleDateClick}
                                    onDateHover={setHovered}
                                />
                                <MiniCalendar
                                    year={viewYear} month={viewMonth}
                                    from={draft.from} to={draft.to}
                                    hovered={hovered} selectionMode={draft.preset === 'since' ? 'since' : 'between'}
                                    pickingEnd={pickingEnd} maxFrom={maxFrom}
                                    onDateClick={handleDateClick}
                                    onDateHover={setHovered}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Footer: Apply / Cancel (only for custom modes) */}
                    {isCustomMode && (
                        <div style={{ borderTop: '1px solid #e9e5ff', padding: '12px 16px', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                            <button
                                type="button"
                                onClick={handleCancel}
                                style={{
                                    border: 'none', cursor: 'pointer', borderRadius: 8,
                                    padding: '8px 16px', backgroundColor: '#e9e5ff',
                                    color: '#7b61ff', fontFamily: '"Google Sans Flex", sans-serif',
                                    fontSize: 'var(--text-btn-sm-size)', fontWeight: 'var(--text-btn-sm-weight)',
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleApply}
                                style={{
                                    border: 'none', cursor: 'pointer', borderRadius: 8,
                                    padding: '8px 16px', backgroundColor: '#7b61ff',
                                    color: '#ffffff', fontFamily: '"Google Sans Flex", sans-serif',
                                    fontSize: 'var(--text-btn-sm-size)', fontWeight: 'var(--text-btn-sm-weight)',
                                }}
                            >
                                Apply
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
