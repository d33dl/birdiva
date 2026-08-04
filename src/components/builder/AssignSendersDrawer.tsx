'use client'

import { useState } from 'react'
import { Drawer } from '@/components/ui/Drawer'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { SENDER_PROFILES, type SenderProfile } from '@/lib/mock-data/builder'

// ─── Component ────────────────────────────────────────────────────────────────

interface AssignSendersDrawerProps {
    open: boolean
    onClose: () => void
    onConfirm?: (senders: SenderProfile[]) => void
    existingSenderIds?: string[]
    mode?: 'initial' | 'add-more'
}

export function AssignSendersDrawer({ open, onClose, onConfirm, existingSenderIds = [], mode = 'initial' }: AssignSendersDrawerProps) {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

    const availableSenders = SENDER_PROFILES.filter(s => !existingSenderIds.includes(s.id))

    function toggle(id: string) {
        setSelectedIds((prev) => {
            const next = new Set(prev)
            next.has(id) ? next.delete(id) : next.add(id)
            return next
        })
    }

    function handleConfirm() {
        onConfirm?.(SENDER_PROFILES.filter(s => selectedIds.has(s.id)))
        onClose()
    }

    const title = mode === 'add-more' ? 'Add sender' : 'Assign senders'

    const buttonLabel = mode === 'add-more'
        ? selectedIds.size > 0
            ? `Add ${selectedIds.size} sender(s)`
            : 'Add sender(s)'
        : selectedIds.size > 0
            ? `Assign ${selectedIds.size} sender${selectedIds.size > 1 ? 's' : ''}`
            : 'Assign senders'

    return (
        <Drawer open={open} onClose={onClose} title={title}>
            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {availableSenders.map((sender) => {
                    const selected = selectedIds.has(sender.id)
                    return (
                        <button
                            key={sender.id}
                            type="button"
                            onClick={() => toggle(sender.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                padding: '10px 12px',
                                borderRadius: 8,
                                border: `1.5px solid ${selected ? '#7b61ff' : '#f4f2ff'}`,
                                backgroundColor: selected ? '#fbfaff' : '#ffffff',
                                cursor: 'pointer',
                                textAlign: 'left',
                                transition: 'border-color 120ms, background-color 120ms',
                                fontFamily: '"Google Sans Flex", sans-serif',
                            }}
                            onMouseEnter={(e) => {
                                if (!selected) e.currentTarget.style.backgroundColor = '#fbfaff'
                            }}
                            onMouseLeave={(e) => {
                                if (!selected) e.currentTarget.style.backgroundColor = '#ffffff'
                            }}
                        >
                            {/* Checkbox */}
                            <div style={{
                                width: 18,
                                height: 18,
                                borderRadius: 4,
                                border: `2px solid ${selected ? '#7b61ff' : '#c7bfe9'}`,
                                backgroundColor: selected ? '#7b61ff' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                transition: 'border-color 120ms, background-color 120ms',
                            }}>
                                {selected && (
                                    <span style={{ color: '#ffffff', display: 'inline-flex' }}>
                                        <Icon name="check" size={13} />
                                    </span>
                                )}
                            </div>

                            {/* Avatar */}
                            <Avatar src={sender.avatarUrl ?? undefined} size="md" />

                            {/* Name + company */}
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 14, fontWeight: 500, color: '#2e2a41', lineHeight: '20px' }}>
                                    {sender.name}
                                </div>
                                <div style={{ fontSize: 13, color: '#7e7c8b', lineHeight: '18px', marginTop: 1 }}>
                                    {sender.company}
                                </div>
                            </div>
                        </button>
                    )
                })}
                {availableSenders.length === 0 && (
                    <p style={{ fontSize: 14, color: '#7e7c8b', textAlign: 'center', padding: '16px 0', fontFamily: '"Google Sans Flex", sans-serif' }}>
                        All senders have already been assigned.
                    </p>
                )}
            </div>

            {/* Footer */}
            <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                <Button
                    variant="primary"
                    size="md"
                    disabled={selectedIds.size === 0}
                    onClick={handleConfirm}
                    style={{ width: '100%' }}
                >
                    {buttonLabel}
                </Button>
            </div>
        </Drawer>
    )
}
