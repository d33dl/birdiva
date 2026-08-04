'use client'

import { useEffect, useRef } from 'react'
import { Icon } from '@/components/ui/Icon'
import type { ActionNodeData } from './ActionNode'
import type { SmallNodeData } from './SmallNode'
import type { SenderProfileNodeData } from './SenderProfileNode'

// ─── Types ────────────────────────────────────────────────────────────────────

export type PickerNodeType = 'action' | 'small' | 'sender-profile'

export interface PickerOption {
    type: PickerNodeType
    icon: string
    label: string
    data: ActionNodeData | SmallNodeData | SenderProfileNodeData
}

export interface PickerContext {
    /** Semantic condition key from the source handle (e.g. 'connected', 'not-connected'). */
    conditionSemantic?: string
    /** True when opening from a SmallNode (Start, Delay, Assign senders). */
    fromSmallNode?: boolean
}

// ─── Filter rules ─────────────────────────────────────────────────────────────

/**
 * Labels allowed per condition semantic.
 * Keys must match ActionNodeCondition.semantic values.
 */
const CONDITION_ALLOW: Record<string, string[]> = {
    // After connection request (no conditions — bottom handle)
    'after-connection-request': ['Check connection', 'Add delay', 'End automation', 'Rotate senders'],
    // Check connection outputs
    'connected':     ['Send message', 'Rotate senders', 'Add delay', 'Send notification', 'End automation'],
    'not-connected': ['Add delay', 'Send notification', 'End automation'],
    // Send message outputs
    'opened':        ['Send message', 'Rotate senders', 'Add delay', 'Send notification', 'End automation'],
    'didnt-open':    ['Send message', 'Add delay', 'Send notification', 'End automation'],
    // End automation output
    'success':       ['Send notification'],
}

/** Labels allowed when adding from a SmallNode (Start, Delay, Assign senders). */
const SMALL_NODE_ALLOW = [
    'Connection request',
    'Check connection',
    'Send message',
    'Add delay',
    'Send notification',
    'End automation',
]

// ─── Options ─────────────────────────────────────────────────────────────────

const COMMON_STATS = [
    { label: 'Completed',   value: 0, color: '#41dbb6' },
    { label: 'In progress', value: 0, color: '#7b61ff' },
]

export const PICKER_OPTIONS: PickerOption[] = [
    {
        type: 'action',
        icon: 'person_add',
        label: 'Connection request',
        data: {
            icon: 'person_add',
            title: 'Connection request',
            delay: '1 min',
            stats: [
                { label: 'Skipped',     value: 0, color: '#2e2a41' },
                { label: 'Complete',    value: 0, color: '#41dbb6' },
                { label: 'In progress', value: 0, color: '#7b61ff' },
            ],
            bottomHandleSemantic: 'after-connection-request',
        } satisfies ActionNodeData,
    },
    {
        type: 'action',
        icon: 'person_check',
        label: 'Check connection',
        data: {
            icon: 'person_check',
            title: 'Check connection',
            stats: COMMON_STATS,
            conditions: [
                { id: 'not-connected', semantic: 'not-connected', label: 'Not connected', iconName: 'chat_error', iconColor: '#ff6f9a' },
                { id: 'connected',     semantic: 'connected',     label: 'Connected',     iconName: 'check',      iconColor: '#41dbb6' },
            ],
        } satisfies ActionNodeData,
    },
    {
        type: 'sender-profile',
        icon: 'autorenew',
        label: 'Rotate senders',
        data: {
            title: 'Rotate senders',
            senders: [],
            delayValue: 0,
            delayUnit: 'min',
        } satisfies SenderProfileNodeData,
    },
    {
        type: 'action',
        icon: 'mail',
        label: 'Send message',
        data: {
            icon: 'mail',
            title: 'Send message',
            placeholder: 'Write your message here…',
            delay: '12 min',
            stats: [
                { label: 'Messages sent', value: 0, color: '#2e2a41' },
                { label: 'Opened',        value: 0, color: '#7b61ff' },
                { label: 'Replied',       value: 0, color: '#41dbb6' },
            ],
            conditions: [
                { id: 'didnt-open', semantic: 'didnt-open', label: "Didn't open", iconName: 'chat_error', iconColor: '#ff6f9a' },
                { id: 'opened',     semantic: 'opened',     label: 'Opened',      iconName: 'check',      iconColor: '#41dbb6' },
            ],
        } satisfies ActionNodeData,
    },
    {
        type: 'small',
        icon: 'schedule',
        label: 'Add delay',
        data: {
            label: 'Delay',
            delayValue: 5,
            delayUnit: 'min',
        } satisfies SmallNodeData,
    },
    {
        type: 'action',
        icon: 'add_alert',
        label: 'Send notification',
        data: {
            icon: 'add_alert',
            title: 'Send me notification',
            delay: '0 min',
            stats: COMMON_STATS,
        } satisfies ActionNodeData,
    },
    {
        type: 'action',
        icon: 'block',
        label: 'End automation',
        data: {
            icon: 'block',
            title: 'End automation',
            delay: '0 min',
            stats: COMMON_STATS,
            conditions: [
                { id: 'success', semantic: 'success', label: 'Success', iconName: 'check', iconColor: '#41dbb6' },
            ],
        } satisfies ActionNodeData,
    },
]

// ─── Filter function ──────────────────────────────────────────────────────────

export function getFilteredOptions(context?: PickerContext): PickerOption[] {
    if (!context) return PICKER_OPTIONS

    if (context.conditionSemantic !== undefined) {
        const allowed = CONDITION_ALLOW[context.conditionSemantic]
        if (!allowed) return PICKER_OPTIONS // unknown semantic — show all
        return PICKER_OPTIONS.filter((opt) => allowed.includes(opt.label))
    }

    if (context.fromSmallNode) {
        return PICKER_OPTIONS.filter((opt) => SMALL_NODE_ALLOW.includes(opt.label))
    }

    return PICKER_OPTIONS
}

// ─── Component ────────────────────────────────────────────────────────────────

interface NodePickerProps {
    onSelect: (opt: PickerOption) => void
    onClose: () => void
    context?: PickerContext
}

export function NodePicker({ onSelect, onClose, context }: NodePickerProps) {
    const ref = useRef<HTMLDivElement>(null)
    const options = getFilteredOptions(context)

    useEffect(() => {
        function handle(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) onClose()
        }
        document.addEventListener('mousedown', handle)
        return () => document.removeEventListener('mousedown', handle)
    }, [onClose])

    if (options.length === 0) return null

    return (
        <div
            ref={ref}
            style={{
                position: 'absolute',
                bottom: 'calc(100% + 8px)',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: '#ffffff',
                border: '1px solid #e9e5ff',
                borderRadius: 8,
                boxShadow: '0 4px 16px rgba(46,42,65,0.12)',
                padding: 4,
                zIndex: 100,
                minWidth: 210,
                fontFamily: '"Google Sans Flex", sans-serif',
            }}
        >
            {options.map((opt) => (
                <button
                    key={opt.label}
                    type="button"
                    onClick={() => onSelect(opt)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        width: '100%',
                        padding: '8px 12px',
                        background: 'none',
                        border: 'none',
                        borderRadius: 6,
                        cursor: 'pointer',
                        fontSize: 14,
                        color: '#2e2a41',
                        textAlign: 'left',
                        fontFamily: '"Google Sans Flex", sans-serif',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f4f2ff' }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
                >
                    <span style={{ color: '#7b61ff', display: 'inline-flex', flexShrink: 0 }}>
                        <Icon name={opt.icon} size={18} />
                    </span>
                    {opt.label}
                </button>
            ))}
        </div>
    )
}
