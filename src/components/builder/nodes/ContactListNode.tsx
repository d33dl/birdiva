'use client'

import { Handle, Position, type NodeProps } from '@xyflow/react'
import { Icon } from '@/components/ui/Icon'
import { useBuilderContext } from '../BuilderContext'

export interface ContactListNodeData extends Record<string, unknown> {
  listName: string
  linkedInContacts: number
  companies: number
  completed: number
  inProgress: number
  delayValue: number
  delayUnit: 'min' | 'hours' | 'days'
}


export function ContactListNode({ id, data }: NodeProps) {
  const d = data as ContactListNodeData
  const { selectNode, selectedNodeId } = useBuilderContext()
  const isSelected = selectedNodeId === id

  return (
    <div
      style={{ fontFamily: 'Commissioner, sans-serif', cursor: 'pointer' }}
      onClick={() => selectNode(id)}
    >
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
        <Handle type="target" position={Position.Top} isConnectable={false}
          style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }} />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, paddingBottom: 8, borderBottom: '1px solid #f4f2ff' }}>
          <div style={{
            width: 40, height: 40, backgroundColor: '#fbfaff', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <span style={{ color: '#2e2a41', display: 'inline-flex' }}><Icon name="contact_page" size={24} /></span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, paddingTop: 2 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#2e2a41', lineHeight: '22px' }}>{d.listName}</span>
            <span style={{ fontSize: 13, color: '#7e7c8b', lineHeight: '18px' }}>Contact list</span>
          </div>
        </div>

        {/* Delay row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: '#7e7c8b', lineHeight: '18px' }}>Delay in reaching each contact:</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#2e2a41', lineHeight: '18px' }}>
            {d.delayValue} {d.delayUnit}
          </span>
        </div>

        {/* Stats table */}
        <div style={{ border: '1px solid #f4f2ff', borderRadius: 8, overflow: 'hidden' }}>
          {[
            { label: 'LinkedIn contacts', value: d.linkedInContacts, color: '#2e2a41' },
            { label: 'Completed',         value: d.completed,        color: '#41dbb6' },
            { label: 'In progress',       value: d.inProgress,       color: '#7b61ff' },
          ].map((row, i, arr) => (
            <div
              key={row.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '4px 12px',
                minHeight: i === 0 ? 32 : 28,
                borderBottom: i < arr.length - 1 ? '1px solid #f4f2ff' : 'none',
              }}
            >
              <span style={{ fontSize: 13, color: '#7e7c8b' }}>{row.label}</span>
              <span style={{ fontSize: 13, color: row.color }}>{row.value.toLocaleString()}</span>
            </div>
          ))}
        </div>

        <Handle type="source" position={Position.Bottom} isConnectable={false}
          style={{ background: '#c7bfe9', border: 'none', width: 8, height: 8 }} />
      </div>
    </div>
  )
}
