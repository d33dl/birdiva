'use client'

import { type Node } from '@xyflow/react'
import { Drawer } from '@/components/ui/Drawer'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Select } from '@/components/ui/Select'
import { Icon } from '@/components/ui/Icon'
import { useBuilderContext } from './BuilderContext'
import type { ContactListNodeData } from './nodes/ContactListNode'
import type { SenderProfileNodeData } from './nodes/SenderProfileNode'
import type { ActionNodeData } from './nodes/ActionNode'
import type { SmallNodeData } from './nodes/SmallNode'

interface NodeSettingsDrawerProps {
  open: boolean
  onClose: () => void
  node: Node | null
  onOpenAddSender: () => void
}

function initials(name: string) {
  return name.split(' ').map(w => w[0] ?? '').join('').slice(0, 2).toUpperCase()
}

// ─── Shared delay selector ────────────────────────────────────────────────────

const DELAY_NUMBER_OPTIONS = Array.from({ length: 60 }, (_, i) => ({
  value: String(i + 1),
  label: String(i + 1),
}))

const DELAY_UNIT_OPTIONS = [
  { value: 'min', label: 'min' },
  { value: 'hours',   label: 'hours'   },
  { value: 'days',    label: 'days'    },
]

function DelaySelector({ nodeId, value, unit }: { nodeId: string; value: number; unit: string }) {
  const { updateNodeData } = useBuilderContext()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{ fontSize: 13, fontWeight: 500, color: '#7e7c8b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        Delay
      </span>
      <div style={{ display: 'flex', gap: 8 }}>
        <Select
          options={DELAY_NUMBER_OPTIONS}
          value={String(value)}
          onChange={(v) => updateNodeData(nodeId, { delayValue: Number(v) })}
          size="md"
          className="flex-1"
        />
        <Select
          options={DELAY_UNIT_OPTIONS}
          value={unit}
          onChange={(v) => updateNodeData(nodeId, { delayUnit: v })}
          size="md"
          className="flex-1"
        />
      </div>
    </div>
  )
}

// ─── Section divider ─────────────────────────────────────────────────────────

function Divider() {
  return <div style={{ height: 1, backgroundColor: '#f4f2ff' }} />
}

// ─── Contact list panel ───────────────────────────────────────────────────────

function ContactListPanel({ nodeId, data }: { nodeId: string; data: ContactListNodeData }) {
  const { replaceNode } = useBuilderContext()

  function handleDelete() {
    replaceNode(nodeId, 'small', {
      label: 'Add contact list',
      setupIcon: 'contact_page',
      drawerType: 'contact-list',
      hideAddButton: true,
    })
  }

  return (
    <>
      {/* Stats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: '#7e7c8b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Stats
        </span>
        {[
          { label: 'Total contacts', value: data.linkedInContacts, color: '#2e2a41' },
          { label: 'Completed',      value: data.completed,        color: '#41dbb6' },
          { label: 'In progress',    value: data.inProgress,       color: '#7b61ff' },
        ].map((row) => (
          <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f4f2ff' }}>
            <span style={{ fontSize: 13, color: '#7e7c8b', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: row.color, flexShrink: 0, display: 'inline-block' }} />
              {row.label}
            </span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#2e2a41' }}>{row.value.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <Divider />

      <DelaySelector nodeId={nodeId} value={data.delayValue} unit={data.delayUnit} />

      <Divider />

      {/* Delete */}
      <Button variant="tertiary" size="sm" onClick={handleDelete} style={{ width: '100%' } as React.CSSProperties}>
        Delete contact list
      </Button>
    </>
  )
}

// ─── Sender profile panel ─────────────────────────────────────────────────────

function SenderPanel({ nodeId, data, onOpenAddSender }: { nodeId: string; data: SenderProfileNodeData; onOpenAddSender: () => void }) {
  const { removeSenderFromNode } = useBuilderContext()

  return (
    <>
      {/* Sender rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: '#7e7c8b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Senders
        </span>
        {data.senders.map((sender) => (
          <div key={sender.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid #f4f2ff' }}>
            <div style={{ borderRadius: '50%', border: '1px solid #f4f2ff', flexShrink: 0 }}>
              <Avatar src={sender.avatarUrl ?? undefined} initials={initials(sender.name)} size="sm" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: '#2e2a41', lineHeight: '20px' }}>{sender.name}</div>
              <div style={{ fontSize: 13, color: '#7e7c8b', lineHeight: '18px' }}>{sender.company}</div>
            </div>
            <button
              type="button"
              onClick={() => removeSenderFromNode(nodeId, sender.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#c7bfe9', flexShrink: 0, display: 'flex', alignItems: 'center', borderRadius: 4 }}
              aria-label={`Remove ${sender.name}`}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        ))}
      </div>

      <Button variant="tertiary" size="sm" onClick={onOpenAddSender} style={{ width: '100%', border: '1px dashed #c7bfe9' } as React.CSSProperties}>
        + Add sender
      </Button>
    </>
  )
}

// ─── Action node panel ────────────────────────────────────────────────────────

function parseDelayString(delay?: string): { value: number; unit: string } {
  if (!delay) return { value: 1, unit: 'min' }
  const [rawVal, rawUnit] = delay.split(' ')
  return { value: parseInt(rawVal) || 1, unit: rawUnit ?? 'min' }
}

function ActionPanel({ nodeId, data }: { nodeId: string; data: ActionNodeData }) {
  const { updateNodeData } = useBuilderContext()
  const parsed = parseDelayString(data.delay)
  const value = data.delayValue ?? parsed.value
  const unit  = data.delayUnit  ?? parsed.unit

  return (
    <>
      {data.placeholder && (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#7e7c8b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Message
            </span>
            <textarea
              value={data.message ?? ''}
              placeholder={data.placeholder}
              onChange={(e) => updateNodeData(nodeId, { message: e.target.value })}
              rows={5}
              style={{
                width: '100%',
                resize: 'vertical',
                border: '1px solid #c7bfe9',
                borderRadius: 8,
                padding: '10px 12px',
                fontSize: 14,
                color: '#2e2a41',
                fontFamily: '"Google Sans Flex", sans-serif',
                lineHeight: '20px',
                boxSizing: 'border-box',
                outline: 'none',
              } as React.CSSProperties}
            />
          </div>
          <Divider />
        </>
      )}
      <DelaySelector nodeId={nodeId} value={value} unit={unit} />
    </>
  )
}

// ─── Delay node panel ─────────────────────────────────────────────────────────

function DelayNodePanel({ nodeId, data }: { nodeId: string; data: SmallNodeData }) {
  return (
    <DelaySelector nodeId={nodeId} value={data.delayValue ?? 5} unit={data.delayUnit ?? 'min'} />
  )
}

// ─── Main drawer ──────────────────────────────────────────────────────────────

export function NodeSettingsDrawer({ open, onClose, node, onOpenAddSender }: NodeSettingsDrawerProps) {
  if (!node) return null

  const { deleteNode } = useBuilderContext()

  const titles: Record<string, string> = {
    'contact-list': 'Contact list',
    'sender-profile': 'Senders',
    'small': 'Delay',
  }
  const title = titles[node.type ?? ''] ?? ((node.data as { title?: string }).title ?? (node.data as { label?: string }).label ?? 'Settings')

  return (
    <Drawer open={open} onClose={onClose} title={title}>
      {node.type === 'contact-list' && (
        <ContactListPanel nodeId={node.id} data={node.data as ContactListNodeData} />
      )}
      {node.type === 'sender-profile' && (
        <SenderPanel nodeId={node.id} data={node.data as SenderProfileNodeData} onOpenAddSender={() => { onClose(); onOpenAddSender() }} />
      )}
      {node.type === 'action' && (
        <ActionPanel nodeId={node.id} data={node.data as ActionNodeData} />
      )}
      {node.type === 'small' && (node.data as SmallNodeData).delayValue != null && (
        <DelayNodePanel nodeId={node.id} data={node.data as SmallNodeData} />
      )}

      {/* Universal footer — Save + Delete */}
      <div style={{ marginTop: 'auto' }}>
        <Divider />
        <div style={{ paddingTop: 12, display: 'flex', gap: 8 }}>
          <Button
            variant="tertiary"
            size="sm"
            onClick={() => deleteNode(node.id)}
            style={{ flex: 1 } as React.CSSProperties}
          >
            Delete node
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
            style={{ flex: 1 } as React.CSSProperties}
          >
            Save
          </Button>
        </div>
      </div>
    </Drawer>
  )
}
