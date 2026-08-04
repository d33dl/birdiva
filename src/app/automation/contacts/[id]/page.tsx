'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { use } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Avatar } from '@/components/ui/Avatar'
import { Drawer } from '@/components/ui/Drawer'
import { Input } from '@/components/ui/Input'
import { TABLE_ROW_HEIGHT, TABLE_BORDER, TableScoreBadge } from '@/components/ui/TablePrimitives'
import { ListItem } from '@/components/ui/Select'
import { getMockContactList } from '@/lib/mock-data/contact-lists'

function initials(name: string) {
    return name.split(' ').map((w) => w[0] ?? '').join('').slice(0, 2).toUpperCase()
}

function ColHeader({ label, sortIcon }: { label: string; sortIcon?: string }) {
    return (
        <span style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 'var(--text-caption-lg-size)',
            lineHeight: 'var(--text-caption-lg-lh)',
            color: '#2e2a41',
            whiteSpace: 'nowrap',
        }}>
            {label}
            {sortIcon && <Icon name={sortIcon} size={20} className="text-[#7e7c8b]" />}
        </span>
    )
}

function RowActionsMenu({ onDelete }: { onDelete: () => void }) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handler(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        if (open) document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [open])

    return (
        <div ref={ref} style={{ position: 'relative' }}>
            <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setOpen(v => !v) }}
                style={{
                    background: 'none', border: 'none', cursor: 'pointer', padding: 4,
                    display: 'flex', alignItems: 'center', borderRadius: 4,
                    color: open ? '#7b61ff' : '#2e2a41',
                    backgroundColor: open ? '#f4f2ff' : 'transparent',
                    transition: 'background-color 120ms, color 120ms',
                }}
            >
                <Icon name="more_horiz" size={24} />
            </button>
            {open && (
                <ul
                    role="menu"
                    style={{
                        position: 'absolute', right: 0, top: 'calc(100% + 4px)',
                        backgroundColor: '#ffffff', border: '1px solid #e9e5ff',
                        borderRadius: 8, boxShadow: '0 4px 16px rgba(46,42,65,0.12)',
                        padding: 4, zIndex: 100, minWidth: 140,
                        listStyle: 'none', margin: 0,
                        fontFamily: '"Google Sans Flex", sans-serif',
                    }}
                >
                    <ListItem label="Remove" onClick={() => { onDelete(); setOpen(false) }} className="!text-[#ff6f9a]" />
                </ul>
            )}
        </div>
    )
}

export default function ContactListDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const router = useRouter()
    const data = getMockContactList(id)

    const [editDrawerOpen, setEditDrawerOpen] = useState(false)
    const [editName, setEditName] = useState(data?.name ?? '')

    if (!data) {
        return (
            <div style={{ padding: 32, fontFamily: '"Google Sans Flex", sans-serif', color: '#2e2a41' }}>
                Contact list not found.
            </div>
        )
    }

    const { name, contacts } = data
    const ROW_H = TABLE_ROW_HEIGHT
    const BORDER = TABLE_BORDER

    function openEditDrawer() {
        setEditName(name)
        setEditDrawerOpen(true)
    }

    function handleEditSave() {
        // TODO: API call — PATCH /contact-lists/${id} { name: editName }
        console.log('Save list name', id, editName)
        setEditDrawerOpen(false)
    }

    function handleDeleteContact(contactId: string) {
        // TODO: API call
        console.log('Remove contact', contactId)
    }

    return (
        <div style={{
            padding: '32px 32px 32px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            fontFamily: '"Google Sans Flex", sans-serif',
            minHeight: '100%',
        }}>
            {/* ── Page header ── */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button
                            type="button"
                            onClick={() => router.push('/automation/contacts')}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#2e2a41', display: 'inline-flex' }}
                        >
                            <Icon name="arrow_back" size={20} />
                        </button>
                        <h1 style={{ fontSize: 'var(--text-h3-size)', fontWeight: 'var(--text-h3-weight)', lineHeight: 'var(--text-h3-lh)', color: '#2e2a41', margin: 0 }}>
                            {name}
                        </h1>
                    </div>
                    <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#7e7c8b', margin: 0, paddingLeft: 28 }}>
                        {contacts.length.toLocaleString()} contacts
                    </p>
                </div>
                <Button variant="secondary" size="sm" onClick={openEditDrawer} style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                    <Icon name="edit" size={16} />
                    Edit
                </Button>
            </div>

            {/* ── Table ── */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden', width: '100%' }}>

                {/* Header */}
                <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER }}>
                    <div style={{ width: 236, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Contact name" sortIcon="sort_by_alpha" /></div>
                    <div style={{ width: 180, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Title" /></div>
                    <div style={{ width: 186, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Company" /></div>
                    <div style={{ width: 120, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Score" sortIcon="swap_vert" /></div>
                    <div style={{ flex: '1 1 0', minWidth: 140, padding: '0 20px' }}><ColHeader label="Last activity" /></div>
                    <div style={{ width: 80, flexShrink: 0, padding: '0 20px', display: 'flex', justifyContent: 'flex-end' }}><ColHeader label="Actions" /></div>
                </div>

                {/* Rows */}
                {contacts.map((contact) => (
                    <div
                        key={contact.id}
                        style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER }}
                    >
                        {/* Contact name */}
                        <div style={{ width: 236, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' }}>
                            <Avatar initials={initials(contact.name)} size="sm" />
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', fontWeight: 500, color: '#2e2a41', lineHeight: 'var(--text-caption-lg-lh)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {contact.name}
                            </span>
                        </div>
                        {/* Title */}
                        <div style={{ width: 180, flexShrink: 0, padding: '0 20px', overflow: 'hidden' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#2e2a41', lineHeight: 'var(--text-caption-lg-lh)', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {contact.title}
                            </span>
                        </div>
                        {/* Company */}
                        <div style={{ width: 186, flexShrink: 0, padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 2, overflow: 'hidden' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#2e2a41', lineHeight: 'var(--text-caption-lg-lh)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{contact.company}</span>
                            <span style={{ fontSize: 'var(--text-caption-sm-size)', color: '#7b61ff', lineHeight: 'normal', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{contact.linkedinUrl}</span>
                        </div>
                        {/* Score */}
                        <div style={{ width: 120, flexShrink: 0, padding: '0 20px' }}>
                            <TableScoreBadge score={contact.score} />
                        </div>
                        {/* Last activity */}
                        <div style={{ flex: '1 1 0', minWidth: 140, padding: '0 20px' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', color: '#7e7c8b', lineHeight: 'var(--text-caption-lg-lh)' }}>
                                {contact.lastActivity}
                            </span>
                        </div>
                        {/* Actions */}
                        <div style={{ width: 80, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                            <RowActionsMenu onDelete={() => handleDeleteContact(contact.id)} />
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Edit contact list drawer ── */}
            <Drawer
                open={editDrawerOpen}
                onClose={() => setEditDrawerOpen(false)}
                title="Edit contact list"
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <Input label="Contact list name" placeholder="List name" value={editName} onChange={(e) => setEditName(e.target.value)} inputSize="md" />
                </div>
                <Button variant="tertiary" onClick={handleEditSave} disabled={!editName.trim()} style={{ width: '100%', justifyContent: 'center' }}>
                    Save
                </Button>
            </Drawer>
        </div>
    )
}
