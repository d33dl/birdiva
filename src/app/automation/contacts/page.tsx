'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Drawer } from '@/components/ui/Drawer'
import { Input } from '@/components/ui/Input'
import { TABLE_ROW_HEIGHT, TABLE_BORDER, TableTagPill } from '@/components/ui/TablePrimitives'
import { ListItem } from '@/components/ui/Select'
import { MOCK_CONTACT_LISTS, type ContactList } from '@/lib/mock-data/contact-lists'

// ─── Types ────────────────────────────────────────────────────────────────────

type DrawerView = 'method' | 'url' | 'edit'

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusPill({ status }: { status: ContactList['status'] }) {
    const isComplete = status === 'complete'
    return (
        <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            fontSize: 'var(--text-caption-lg-size)',
            lineHeight: 'var(--text-caption-lg-lh)',
            color: isComplete ? '#41dbb6' : '#7e7c8b',
        }}>
            {isComplete ? 'Complete' : 'In progress'}
        </span>
    )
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

function RowActionsMenu({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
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
                    <ListItem label="Edit" onClick={() => { onEdit(); setOpen(false) }} />
                    <ListItem label="Delete" onClick={() => { onDelete(); setOpen(false) }} className="!text-[#ff6f9a]" />
                </ul>
            )}
        </div>
    )
}

function MethodOption({
    icon, title, subtitle, onStart,
}: {
    icon: string; title: string; subtitle?: string; onStart: () => void
}) {
    return (
        <button
            type="button"
            onClick={onStart}
            style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e9e5ff',
                borderRadius: 8,
                padding: 'var(--spacing-l)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-m)',
                width: '100%',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: '"Google Sans Flex", sans-serif',
                transition: 'border-color 150ms, box-shadow 150ms',
            }}
            onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#c7bfe9'
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(123,97,255,0.08)'
            }}
            onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e9e5ff'
                e.currentTarget.style.boxShadow = 'none'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-m)' }}>
                <div style={{
                    backgroundColor: '#fbfaff',
                    padding: 'var(--spacing-m)',
                    borderRadius: 8,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                }}>
                    <Icon name={icon} size={24} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
                    <span style={{ fontSize: 18, lineHeight: '26px', color: '#2e2a41', fontWeight: 400 }}>{title}</span>
                    {subtitle && (
                        <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#7e7c8b' }}>{subtitle}</span>
                    )}
                </div>
            </div>
            <div style={{
                backgroundColor: '#e9e5ff',
                padding: 'var(--spacing-l) var(--spacing-xl)',
                borderRadius: 8,
                textAlign: 'center',
                fontSize: 'var(--text-body-default-size)',
                fontWeight: 500,
                lineHeight: '20px',
                color: '#7b61ff',
                width: '100%',
                boxSizing: 'border-box',
            }}>
                Start
            </div>
        </button>
    )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactsPage() {
    const router = useRouter()
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [drawerView, setDrawerView] = useState<DrawerView>('method')
    const [listName, setListName] = useState('')
    const [pasteUrl, setPasteUrl] = useState('')

    // Edit drawer state
    const [editingListId, setEditingListId] = useState<string | null>(null)
    const [editName, setEditName] = useState('')

    // CSV file input ref
    const csvInputRef = useRef<HTMLInputElement>(null)

    function openDrawer() {
        setDrawerView('method')
        setListName('')
        setPasteUrl('')
        setDrawerOpen(true)
    }

    function openEditDrawer(list: ContactList) {
        setEditingListId(list.id)
        setEditName(list.name)
        setDrawerView('edit')
        setDrawerOpen(true)
    }

    function handleAdd() {
        // TODO: API call
        setDrawerOpen(false)
    }

    function handleEditSave() {
        // TODO: API call — PATCH /contact-lists/${editingListId} { name: editName }
        console.log('Save list', editingListId, editName)
        setDrawerOpen(false)
        setEditingListId(null)
    }

    function handleDelete(listId: string) {
        // TODO: API call
        console.log('Delete list', listId)
    }

    function handleCsvChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null
        if (file) {
            // TODO: upload CSV
            console.log('Upload CSV:', file.name)
        }
    }

    const lists = MOCK_CONTACT_LISTS
    const ROW_H = TABLE_ROW_HEIGHT
    const BORDER = TABLE_BORDER

    return (
        <div style={{
            padding: '32px 32px 32px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            fontFamily: '"Google Sans Flex", sans-serif',
            minHeight: '100%',
        }}>
            {/* Hidden CSV file input */}
            <input
                ref={csvInputRef}
                type="file"
                accept=".csv,.xls,.xlsx,.xicl"
                style={{ display: 'none' }}
                onChange={handleCsvChange}
            />

            {/* ── Page header ── */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <h1 style={{ fontSize: 'var(--text-h3-size)', fontWeight: 'var(--text-h3-weight)', lineHeight: 'var(--text-h3-lh)', color: '#2e2a41', margin: 0 }}>
                        Contact list
                    </h1>
                    <p style={{ fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)', color: '#2e2a41', margin: 0 }}>
                        Add contact list using LinkedIn Navigator
                    </p>
                </div>
                <Button variant="primary" onClick={openDrawer} style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                    <Icon name="add" size={20} />
                    New contact list
                </Button>
            </div>

            {/* ── Table ── */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden', width: '100%' }}>

                {/* Header */}
                <div style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER }}>
                    <div style={{ flex: '1 1 0', minWidth: 200, padding: '0 20px' }}><ColHeader label="Name" sortIcon="sort_by_alpha" /></div>
                    <div style={{ width: 154, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Date added" sortIcon="swap_vert" /></div>
                    <div style={{ width: 140, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Status" /></div>
                    <div style={{ width: 110, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Contacts" /></div>
                    <div style={{ width: 120, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Companies" /></div>
                    <div style={{ width: 160, flexShrink: 0, padding: '0 20px' }}><ColHeader label="Tags" /></div>
                    <div style={{ width: 100, flexShrink: 0, padding: '0 20px', display: 'flex', justifyContent: 'flex-end' }}><ColHeader label="Actions" /></div>
                </div>

                {/* Rows */}
                {lists.map((list) => (
                    <div
                        key={list.id}
                        style={{ display: 'flex', height: ROW_H, alignItems: 'center', borderBottom: BORDER, cursor: 'pointer' }}
                        onClick={() => router.push(`/automation/contacts/${list.id}`)}
                    >
                        <div style={{ flex: '1 1 0', minWidth: 200, padding: '0 20px', overflow: 'hidden' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {list.name}
                            </span>
                        </div>
                        <div style={{ width: 154, flexShrink: 0, padding: '0 20px' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>{list.dateAdded}</span>
                        </div>
                        <div style={{ width: 140, flexShrink: 0, padding: '0 20px' }}>
                            <StatusPill status={list.status} />
                        </div>
                        <div style={{ width: 110, flexShrink: 0, padding: '0 20px' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>{list.contacts.toLocaleString()}</span>
                        </div>
                        <div style={{ width: 120, flexShrink: 0, padding: '0 20px' }}>
                            <span style={{ fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)', color: '#2e2a41' }}>{list.companies.toLocaleString()}</span>
                        </div>
                        <div style={{ width: 160, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', gap: 4 }}>
                            {list.tags.map((tag) => <TableTagPill key={tag} label={tag} />)}
                        </div>
                        <div
                            style={{ width: 100, flexShrink: 0, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <RowActionsMenu
                                onEdit={() => openEditDrawer(list)}
                                onDelete={() => handleDelete(list.id)}
                            />
                            <button
                                type="button"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2e2a41', padding: 4, display: 'inline-flex', borderRadius: 4 }}
                                onClick={() => router.push(`/automation/contacts/${list.id}`)}
                            >
                                <Icon name="chevron_right" size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── "Contact list adding" drawer ── */}
            <Drawer open={drawerOpen && drawerView === 'method'} onClose={() => setDrawerOpen(false)} title="Contact list adding">
                <MethodOption icon="link" title="Add contact list via Navigator URL" subtitle="Automatically import contacts from Navigator by URL" onStart={() => setDrawerView('url')} />
                <MethodOption icon="attach_file" title="Import file" subtitle=".csv, .xls, .xicl" onStart={() => { setDrawerOpen(false); csvInputRef.current?.click() }} />
                <MethodOption icon="tune" title="Manual" subtitle="Build your own contact list" onStart={() => {}} />
            </Drawer>

            {/* ── "New contact list" URL drawer ── */}
            <Drawer
                open={drawerOpen && drawerView === 'url'}
                onClose={() => setDrawerOpen(false)}
                onBack={() => setDrawerView('method')}
                title="New contact list"
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <Input label="Contact list name" placeholder="Placeholder" value={listName} onChange={(e) => setListName(e.target.value)} inputSize="md" />
                    <Input label="Paste URL" placeholder="sales.linkedin.com/search=?query-name" value={pasteUrl} onChange={(e) => setPasteUrl(e.target.value)} inputSize="md" />
                </div>
                <Button variant="tertiary" onClick={handleAdd} disabled={!listName.trim() || !pasteUrl.trim()} style={{ width: '100%', justifyContent: 'center' }}>
                    Add
                </Button>
            </Drawer>

            {/* ── Edit contact list drawer ── */}
            <Drawer
                open={drawerOpen && drawerView === 'edit'}
                onClose={() => { setDrawerOpen(false); setEditingListId(null) }}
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
