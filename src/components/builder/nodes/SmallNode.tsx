'use client'

import { useState } from 'react'
import { Handle, Position, type NodeProps, useReactFlow } from '@xyflow/react'
import { Icon } from '@/components/ui/Icon'
import { NodePicker, type PickerOption } from './nodePicker'
import { useBuilderContext, type BuilderDrawerType } from '../BuilderContext'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SmallNodeData extends Record<string, unknown> {
    label: string
    /** When true the node has no target handle (used for the Start node). */
    isStart?: boolean
    /**
     * When set, renders the node in "setup action" style:
     * a purple Material Symbols icon + purple label, clickable to open a drawer.
     */
    setupIcon?: string
    /** Which drawer to open when the node pill is clicked. Requires setupIcon. */
    drawerType?: BuilderDrawerType
    /** When true, hides the + add-node button below this node. */
    hideAddButton?: boolean
    /** Delay value for delay nodes (e.g. 5) */
    delayValue?: number
    /** Delay unit for delay nodes (e.g. 'minutes') */
    delayUnit?: string
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Small, single-line node — used for Start and Delay nodes.
 *
 * Has a + button below that opens a NodePicker to add and connect
 * the next node. Manual drag-to-connect is disabled (isConnectable=false).
 */
export function SmallNode({ id, data }: NodeProps) {
    const d = data as SmallNodeData
    const [pickerOpen, setPickerOpen] = useState(false)
    const { getNode, setNodes, setEdges } = useReactFlow()
    const { openDrawer, selectNode, selectedNodeId } = useBuilderContext()
    const isSelected = !d.setupIcon && !d.isStart && selectedNodeId === id

    function handleAddNode(opt: PickerOption) {
        const current = getNode(id)
        const pos = current?.position ?? { x: 0, y: 0 }
        const newId = `${id}-${Date.now()}`

        const newNodeData =
            opt.type === 'action'
                ? {
                      ...(opt.data as Record<string, unknown>),
                      conditions: (opt.data as { conditions?: { id: string }[] }).conditions?.map(
                          (c) => ({ ...c, id: `${newId}-${c.id}` })
                      ),
                  }
                : opt.data

        setNodes((nodes) => [
            ...nodes,
            { id: newId, type: opt.type, position: { x: pos.x, y: pos.y + 134 }, data: newNodeData },
        ])
        setEdges((edges) => [
            ...edges,
            {
                id: `e-${id}-${newId}`,
                source: id,
                target: newId,
                style: { stroke: '#c7bfe9', strokeWidth: 1.5 },
            },
        ])
        setPickerOpen(false)
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            fontFamily: '"Google Sans Flex", sans-serif',
        }}>
            {/* Node pill */}
            <div
                onClick={d.setupIcon && d.drawerType ? () => openDrawer(d.drawerType!) : (!d.isStart && !d.setupIcon ? () => selectNode(id) : undefined)}
                style={{
                    backgroundColor: '#ffffff',
                    border: isSelected ? '2px solid #7b61ff' : '1px solid #f4f2ff',
                    borderRadius: 8,
                    padding: '8px 12px',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 1px 4px rgba(46,42,65,0.06)',
                    position: 'relative',
                    cursor: d.setupIcon || (!d.isStart && !d.setupIcon) ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    gap: d.setupIcon ? 6 : 0,
                }}
            >
                {!d.isStart && (
                    <Handle
                        type="target"
                        position={Position.Top}
                        isConnectable={false}
                        style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }}
                    />
                )}

                {d.setupIcon && (
                    <span style={{ color: '#7b61ff', display: 'inline-flex', flexShrink: 0 }}>
                        <Icon name={d.setupIcon} size={18} />
                    </span>
                )}

                <span style={{
                    fontSize: d.setupIcon ? 15 : 14,
                    fontWeight: d.setupIcon ? 500 : (d.isStart ? 500 : 400),
                    color: d.setupIcon ? '#7b61ff' : '#2e2a41',
                    lineHeight: '20px',
                }}>
                    {d.delayValue != null ? `Delay: ${d.delayValue} ${d.delayUnit ?? 'min'}` : d.label}
                </span>

                <Handle
                    type="source"
                    position={Position.Bottom}
                    isConnectable={false}
                    style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }}
                />
            </div>

            {/* + Add next node */}
            {!d.hideAddButton && (
                <div style={{ position: 'relative' }}>
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setPickerOpen((v) => !v) }}
                        style={{
                            width: 28,
                            height: 28,
                            border: '1px solid #c7bfe9',
                            borderRadius: 8,
                            backgroundColor: pickerOpen ? '#f4f2ff' : '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            padding: 0,
                            transition: 'background-color 120ms',
                        }}
                    >
                        <span style={{ color: '#7b61ff', display: 'inline-flex' }}>
                            <Icon name="add" size={20} />
                        </span>
                    </button>

                    {pickerOpen && (
                        <NodePicker
                            onSelect={handleAddNode}
                            onClose={() => setPickerOpen(false)}
                            context={{ fromSmallNode: true }}
                        />
                    )}
                </div>
            )}
        </div>
    )
}
