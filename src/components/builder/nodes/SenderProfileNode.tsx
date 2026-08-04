'use client'

import { useState } from 'react'
import { Handle, Position, type NodeProps, useReactFlow, useEdges } from '@xyflow/react'
import { Icon } from '@/components/ui/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { NodePicker, type PickerOption } from './nodePicker'
import { useBuilderContext } from '../BuilderContext'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SenderProfileNodeData extends Record<string, unknown> {
  /** 1–5 senders to display. */
  senders: { id: string; name: string; avatarUrl: string | null; company: string }[]
  delayValue: number
  delayUnit: 'min' | 'hours' | 'days'
  /** Override the node title. Defaults to 'Sender profiles'. */
  title?: string
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function initials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Sender Profile node — displays 1–5 senders with their avatars and names.
 * Clicking the card opens node settings. The + button adds the next automation node.
 *
 * Reuses: Avatar (src/components/ui/Avatar.tsx)
 */
export function SenderProfileNode({ id, data }: NodeProps) {
  const d = data as SenderProfileNodeData
  const { getNode, setNodes, setEdges } = useReactFlow()
  const { selectNode, selectedNodeId } = useBuilderContext()
  const isSelected = selectedNodeId === id
  const [pickerOpen, setPickerOpen] = useState(false)
  const edges = useEdges()
  const hasOutgoingNode = edges.some(e => e.source === id)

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

    // 120px base card height + 44px per sender row + 36px button area + 60px gap
    const yOffset = 120 + d.senders.length * 44 + 36 + 60
    setNodes((nodes) => [
      ...nodes,
      { id: newId, type: opt.type, position: { x: pos.x, y: pos.y + yOffset }, data: newNodeData },
    ])
    setEdges((edges) => [
      ...edges,
      { id: `e-${id}-${newId}`, source: id, target: newId, style: { stroke: '#c7bfe9', strokeWidth: 1.5 } },
    ])
    setPickerOpen(false)
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        fontFamily: '"Google Sans Flex", sans-serif',
        cursor: 'pointer',
      }}
      onClick={() => selectNode(id)}
    >
      {/* ── Node card ── */}
      <div style={{
        width: 288,
        backgroundColor: '#ffffff',
        border: isSelected ? '2px solid #7b61ff' : '1px solid #f4f2ff',
        borderRadius: 12,
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        boxShadow: '0 1px 4px rgba(46,42,65,0.06)',
        position: 'relative',
      }}>
        <Handle
          type="target"
          position={Position.Top}
          isConnectable={false}
          style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }}
        />

        {/* Header */}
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
            <span style={{ color: '#2e2a41', display: 'inline-flex' }}><Icon name="group" size={24} /></span>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#2e2a41', lineHeight: '22px', paddingTop: 9 }}>
            {d.title ?? 'Sender profiles'}
          </span>
        </div>

        {/* Sender rows */}
        {d.senders.map((sender, i) => (
          <div
            key={sender.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              minHeight: 36,
              borderBottom: i < d.senders.length - 1 ? '1px solid #f4f2ff' : 'none',
              paddingBottom: i < d.senders.length - 1 ? 8 : 0,
            }}
          >
            <div style={{ flexShrink: 0, border: '1px solid #f4f2ff', borderRadius: '50%' }}>
              <Avatar
                src={sender.avatarUrl ?? undefined}
                initials={initials(sender.name)}
                size="sm"
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, color: '#2e2a41', lineHeight: '20px' }}>
                {sender.name}
              </div>
              <div style={{ fontSize: 13, color: '#7e7c8b', lineHeight: '18px' }}>
                {sender.company}
              </div>
            </div>
          </div>
        ))}

        <Handle
          type="source"
          position={Position.Bottom}
          isConnectable={false}
          style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }}
        />
      </div>

      {/* + Add next node — hidden once a node is connected */}
      {!hasOutgoingNode && <div style={{ position: 'relative' }} onClick={(e) => e.stopPropagation()}>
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
          <span style={{ color: '#7b61ff', display: 'inline-flex' }}><Icon name="add" size={20} /></span>
        </button>

        {pickerOpen && (
          <NodePicker
            onSelect={handleAddNode}
            onClose={() => setPickerOpen(false)}
          />
        )}
      </div>}
    </div>
  )
}
