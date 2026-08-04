'use client'

import { useState } from 'react'
import { Drawer } from '@/components/ui/Drawer'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { CONTACT_LISTS, type ContactListItem } from '@/lib/mock-data/builder'

// ─── Component ────────────────────────────────────────────────────────────────

interface ContactListDrawerProps {
    open: boolean
    onClose: () => void
    onConfirm?: (list: ContactListItem) => void
}

export function ContactListDrawer({ open, onClose, onConfirm }: ContactListDrawerProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null)

    function handleConfirm() {
        if (!selectedId) return
        const list = CONTACT_LISTS.find(l => l.id === selectedId)
        if (!list) return
        onConfirm?.(list)
        onClose()
    }

    return (
        <Drawer open={open} onClose={onClose} title="Add contact list">
            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {CONTACT_LISTS.map((list) => {
                    const selected = selectedId === list.id
                    return (
                        <button
                            key={list.id}
                            type="button"
                            onClick={() => setSelectedId(list.id)}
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
                            {/* Selection dot */}
                            <div style={{
                                width: 18,
                                height: 18,
                                borderRadius: '50%',
                                border: `2px solid ${selected ? '#7b61ff' : '#c7bfe9'}`,
                                backgroundColor: selected ? '#7b61ff' : 'transparent',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                transition: 'border-color 120ms, background-color 120ms',
                            }}>
                                {selected && (
                                    <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffffff' }} />
                                )}
                            </div>

                            {/* Text */}
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontSize: 14, fontWeight: 500, color: '#2e2a41', lineHeight: '20px' }}>
                                    {list.name}
                                </div>
                                <div style={{ display: 'flex', gap: 12, marginTop: 2 }}>
                                    <span style={{ fontSize: 13, color: '#7e7c8b', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <Icon name="person" size={14} />
                                        {list.linkedInContacts.toLocaleString()} contacts
                                    </span>
                                    <span style={{ fontSize: 13, color: '#7e7c8b', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <Icon name="work" size={14} />
                                        {list.companies} companies
                                    </span>
                                </div>
                            </div>
                        </button>
                    )
                })}
            </div>

            {/* Footer */}
            <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                <Button
                    variant="primary"
                    size="md"
                    disabled={!selectedId}
                    onClick={handleConfirm}
                    style={{ width: '100%' }}
                >
                    Confirm selection
                </Button>
            </div>
        </Drawer>
    )
}
