'use client'

import { useState } from 'react'
import { Handle, Position, type NodeProps, useReactFlow, useEdges } from '@xyflow/react'
import { Icon } from '@/components/ui/Icon'
import { NodePicker, getFilteredOptions, type PickerOption, type PickerContext } from './nodePicker'
import { useBuilderContext } from '../BuilderContext'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ActionNodeStat {
    label: string
    value: number
    /** '#41dbb6' for completed/success, '#7b61ff' for in-progress */
    color: string
}

export interface ActionNodeCondition {
    /** Used as the Handle id for outgoing edges. */
    id: string
    /** Semantic key used for picker filtering (e.g. 'connected', 'not-connected'). */
    semantic?: string
    label: string
    /** Material Symbols icon name, e.g. 'check', 'chat_error' */
    iconName: string
    /** CSS color for the icon, e.g. '#41dbb6', '#ff6f9a' */
    iconColor: string
}

export interface ActionNodeData extends Record<string, unknown> {
    /** Material Symbols icon name for the node header */
    icon: string
    title: string
    /** Static delay string used as initial display value, e.g. "1 min" */
    delay?: string
    /** Live delay value — set by the settings drawer, takes precedence over `delay` */
    delayValue?: number
    /** Live delay unit — set by the settings drawer */
    delayUnit?: string
    /** When present, renders a message input placeholder */
    placeholder?: string
    /** User-authored message content — takes precedence over placeholder for display */
    message?: string
    stats?: ActionNodeStat[]
    /** Output condition handles rendered below the node body */
    conditions?: ActionNodeCondition[]
    /** true = no target handle at top (for first-action nodes) */
    isFirst?: boolean
    /** true = hide the bottom + button (for terminal nodes like End automation, Send notification) */
    hideOutputButton?: boolean
    /** Semantic key for the bottom source handle when conditions.length === 0 */
    bottomHandleSemantic?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Large action node — used for Connection request, Send message,
 * End automation, Send me notification, etc.
 *
 * All handles have isConnectable=false — edges are created only via
 * the + button which opens a NodePicker and programmatically adds
 * a new connected node below.
 */
export function ActionNode({ id, data }: NodeProps) {
    const d = data as ActionNodeData
    const conditions = d.conditions ?? []
    const NODE_WIDTH = 288
    const { getNode, setNodes, setEdges } = useReactFlow()
    const { selectNode, selectedNodeId } = useBuilderContext()
    const isSelected = selectedNodeId === id
    const edges = useEdges()

    // Which condition's picker is open (by condition id), or null
    const [openPickerFor, setOpenPickerFor] = useState<string | null>(null)

    // Bottom output (conditionless nodes with an output)
    const bottomHandleId = d.bottomHandleSemantic ?? 'output'
    const bottomPickerCtx: PickerContext | undefined = d.bottomHandleSemantic
        ? { conditionSemantic: d.bottomHandleSemantic }
        : undefined
    const showBottomOutput = conditions.length === 0 && !d.hideOutputButton
    const bottomHasOptions = showBottomOutput ? getFilteredOptions(bottomPickerCtx).length > 0 : false
    const bottomHasEdge = showBottomOutput ? edges.some(e => e.source === id && e.sourceHandle === bottomHandleId) : false

    function handleAddNode(conditionId: string, option: PickerOption) {
        const current = getNode(id)
        const pos = current?.position ?? { x: 0, y: 0 }

        // Estimate this node's rendered height so the new node lands ~60px below
        const DESIRED_GAP = 60
        const estimatedHeight =
            170                                                        // base card (title + delay + stats + padding)
            + (d.placeholder || d.message ? 56 : 0)                  // message area
            + (conditions.length > 0 ? 73 : 0)                       // conditions section
            + (showBottomOutput ? 32 : 0)                             // bottom + button
        const yOffset = estimatedHeight + DESIRED_GAP

        const condIndex = conditions.findIndex((c) => c.id === conditionId)
        const xOffset = conditions.length > 1
            ? (condIndex - (conditions.length - 1) / 2) * 320
            : 0

        const newId = `${id}-${conditionId}-${Date.now()}`
        const newNodeData =
            option.type === 'action'
                ? {
                      ...(option.data as Record<string, unknown>),
                      conditions: (option.data as { conditions?: { id: string }[] }).conditions?.map(
                          (c) => ({ ...c, id: `${newId}-${c.id}` })
                      ),
                  }
                : option.data
        setNodes((nodes) => [
            ...nodes,
            {
                id: newId,
                type: option.type,
                position: { x: pos.x + xOffset, y: pos.y + yOffset },
                data: newNodeData,
            },
        ])
        setEdges((edges) => [
            ...edges,
            {
                id: `e-${id}-${conditionId}-${newId}`,
                source: id,
                sourceHandle: conditionId,
                target: newId,
                style: { stroke: '#c7bfe9', strokeWidth: 1.5 },
            },
        ])
        setOpenPickerFor(null)
    }

    return (
        <div
            style={{ position: 'relative', width: NODE_WIDTH, fontFamily: '"Google Sans Flex", sans-serif', cursor: 'pointer' }}
            onClick={() => selectNode(id)}
        >
            {/* Incoming handle — not connectable via drag */}
            {!d.isFirst && (
                <Handle
                    type="target"
                    position={Position.Top}
                    isConnectable={false}
                    style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }}
                />
            )}

            {/* ── Main node body ── */}
            <div style={{
                backgroundColor: '#ffffff',
                border: isSelected ? '2px solid #7b61ff' : '1px solid #f4f2ff',
                borderRadius: 12,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                boxShadow: '0 1px 4px rgba(46,42,65,0.06)',
            }}>
                {/* Title row: icon badge + node name */}
                <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 8,
                    paddingBottom: 8,
                    borderBottom: '1px solid #f4f2ff',
                }}>
                    <div style={{
                        width: 40,
                        height: 40,
                        backgroundColor: '#fbfaff',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <Icon name={d.icon} size={24} />
                    </div>
                    <span style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: '#2e2a41',
                        lineHeight: '22px',
                        paddingTop: 9,
                        flex: 1,
                    }}>
                        {d.title}
                    </span>
                </div>

                {/* Message area (Send message node) */}
                {(d.placeholder || d.message) && (
                    <div style={{
                        border: '1px solid #c7bfe9',
                        borderRadius: 8,
                        padding: '12px 16px',
                        fontSize: 15,
                        color: d.message ? '#2e2a41' : '#7e7c8b',
                        lineHeight: '22px',
                    }}>
                        {d.message ?? d.placeholder}
                    </div>
                )}

                {/* Delay between executions */}
                {(d.delay || d.delayValue != null) && (() => {
                    const [rawVal, rawUnit] = (d.delay ?? '').split(' ')
                    const val  = d.delayValue ?? (parseInt(rawVal) || 1)
                    const unit = d.delayUnit  ?? rawUnit ?? 'min'
                    return (
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: 13, color: '#7e7c8b', lineHeight: '20px' }}>Delay between executions:</span>
                            <span style={{ fontSize: 13, fontWeight: 600, color: '#2e2a41', lineHeight: '20px' }}>{val} {unit}</span>
                        </div>
                    )
                })()}

                {/* Stats table */}
                {d.stats && d.stats.length > 0 && (
                    <div style={{ border: '1px solid #f4f2ff', borderRadius: 8, overflow: 'hidden' }}>
                        {d.stats.map((stat, i) => (
                            <div
                                key={i}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '4px 12px',
                                    minHeight: i === 0 ? 32 : 28,
                                    borderBottom: i < d.stats!.length - 1 ? '1px solid #f4f2ff' : 'none',
                                }}
                            >
                                <span style={{ fontSize: 13, color: '#7e7c8b' }}>{stat.label}</span>
                                <span style={{ fontSize: 13, color: stat.color }}>{stat.value}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── Bottom output (conditionless nodes) ── */}
            {showBottomOutput && (
                <>
                    {bottomHasOptions && !bottomHasEdge && (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 4 }}>
                            <div style={{ position: 'relative' }}>
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); setOpenPickerFor(p => p === bottomHandleId ? null : bottomHandleId) }}
                                    style={{
                                        width: 28,
                                        height: 28,
                                        border: '1px solid #c7bfe9',
                                        borderRadius: 8,
                                        backgroundColor: openPickerFor === bottomHandleId ? '#f4f2ff' : '#ffffff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        padding: 0,
                                        transition: 'background-color 120ms',
                                        color: '#7b61ff',
                                    }}
                                >
                                    <Icon name="add" size={20} />
                                </button>
                                {openPickerFor === bottomHandleId && (
                                    <NodePicker
                                        onSelect={(opt) => handleAddNode(bottomHandleId, opt)}
                                        onClose={() => setOpenPickerFor(null)}
                                        context={bottomPickerCtx}
                                    />
                                )}
                            </div>
                        </div>
                    )}
                    <Handle
                        type="source"
                        position={Position.Bottom}
                        id={bottomHandleId}
                        isConnectable={false}
                        style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }}
                    />
                </>
            )}

            {/* ── Condition outputs ── */}
            {conditions.length > 0 && (
                <div style={{
                    display: 'flex',
                    gap: 4,
                    marginTop: 4,
                    justifyContent: conditions.length === 1 ? 'center' : 'space-between',
                }}>
                    {conditions.map((cond, i) => (
                        <div
                            key={cond.id}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 8,
                                flex: 1,
                                position: 'relative',
                            }}
                        >
                            {/* Condition label pill */}
                            <div style={{
                                border: '1px solid #f4f2ff',
                                borderRadius: 8,
                                padding: '8px 12px',
                                backgroundColor: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4,
                                fontSize: 13,
                                color: '#2e2a41',
                                whiteSpace: 'nowrap',
                                width: '100%',
                                justifyContent: 'center',
                                boxSizing: 'border-box',
                            }}>
                                <span style={{ color: cond.iconColor, display: 'inline-flex' }}>
                                    <Icon name={cond.iconName} size={20} />
                                </span>
                                {cond.label}
                            </div>

                            {/* + Add node button + picker — hidden once this condition has an outgoing edge */}
                            {(() => {
                                const pickerContext: PickerContext = { conditionSemantic: cond.semantic ?? cond.id }
                                const hasOptions = getFilteredOptions(pickerContext).length > 0
                                const hasEdge = edges.some(e => e.source === id && e.sourceHandle === cond.id)
                                return hasOptions && !hasEdge ? (
                                    <div style={{ position: 'relative' }}>
                                        <button
                                            type="button"
                                            onClick={(e) => { e.stopPropagation(); setOpenPickerFor((prev) => prev === cond.id ? null : cond.id) }}
                                            style={{
                                                width: 28,
                                                height: 28,
                                                border: '1px solid #c7bfe9',
                                                borderRadius: 8,
                                                backgroundColor: openPickerFor === cond.id ? '#f4f2ff' : '#ffffff',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                                padding: 0,
                                                transition: 'background-color 120ms',
                                                color: '#7b61ff',
                                            }}
                                        >
                                            <Icon name="add" size={20} />
                                        </button>

                                        {openPickerFor === cond.id && (
                                            <NodePicker
                                                onSelect={(opt) => handleAddNode(cond.id, opt)}
                                                onClose={() => setOpenPickerFor(null)}
                                                context={pickerContext}
                                            />
                                        )}
                                    </div>
                                ) : null
                            })()}

                            {/* Outgoing handle — not connectable via drag */}
                            <Handle
                                type="source"
                                position={Position.Bottom}
                                id={cond.id}
                                isConnectable={false}
                                style={{
                                    bottom: -4,
                                    left: '50%',
                                    background: '#c7bfe9',
                                    border: 'none',
                                    width: 8,
                                    height: 8,
                                    transform: 'translate(-50%, 0)',
                                    position: 'absolute',
                                }}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
