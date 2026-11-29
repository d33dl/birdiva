'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { ChatComposer } from '@/components/ui/ChatComposer'
import { Chip } from '@/components/ui/Chip'
import { CircleFlag } from '@/components/ui/CircleFlag'
import { Icon } from '@/components/ui/Icon'
import { ChatMessage } from '@/components/ui/MessageBubble'
import { SENTIMENT_LABEL, type InboxThread } from '@/lib/campaigns/inbox'
import type { Sentiment } from '@/lib/campaigns/simulate'
import { useCampaigns } from '@/lib/campaigns/store'
import type { Sender } from '@/lib/campaigns/types'
import { dayLabel } from './shared'

const SENTIMENT_TONE: Record<Sentiment, 'success' | 'accent' | 'default'> = {
    interested: 'success',
    question: 'accent',
    'not-now': 'default',
    referral: 'default',
}

/**
 * Replies across campaigns, as synced from GetSales. Selecting a thread marks it
 * read; replies typed here are kept with the thread.
 */
export function InboxView({ threads, sender, showCampaign = true, emptyText }: {
    threads: InboxThread[]
    sender: Sender | null
    showCampaign?: boolean
    emptyText: string
}) {
    const sent = useCampaigns((s) => s.sent)
    const readThreads = useCampaigns((s) => s.readThreads)
    const markRead = useCampaigns((s) => s.markRead)
    const sendMessage = useCampaigns((s) => s.sendMessage)

    const [filter, setFilter] = useState<Sentiment | 'all'>('all')
    const [openId, setOpenId] = useState<string | null>(null)

    const shown = useMemo(() => (filter === 'all' ? threads : threads.filter((t) => t.sentiment === filter)), [threads, filter])
    const open = shown.find((t) => t.id === openId) ?? shown[0] ?? null

    useEffect(() => {
        if (open) markRead(open.id)
    }, [open, markRead])

    // Keep the latest message in view when a thread opens or a reply is sent.
    const messagesRef = useRef<HTMLDivElement>(null)
    const sentCount = open ? (sent[open.id]?.length ?? 0) : 0
    useEffect(() => {
        const el = messagesRef.current
        if (el) el.scrollTop = el.scrollHeight
    }, [open?.id, sentCount])

    const counts = useMemo(() => {
        const c: Record<string, number> = {}
        for (const t of threads) c[t.sentiment] = (c[t.sentiment] ?? 0) + 1
        return c
    }, [threads])

    if (threads.length === 0) {
        return (
            <div className="cmp-inbox-empty">
                <Icon name="mark_email_unread" size={28} />
                <p>{emptyText}</p>
            </div>
        )
    }

    return (
        <div className="cmp-inbox">
            <div className="cmp-inbox-filters" role="group" aria-label="Filter replies">
                <Chip size="sm" tone={filter === 'all' ? 'accent' : 'default'} pressed={filter === 'all'} onClick={() => setFilter('all')}>
                    All · {threads.length}
                </Chip>
                {(Object.keys(SENTIMENT_LABEL) as Sentiment[])
                    .filter((s) => counts[s])
                    .map((s) => (
                        <Chip
                            key={s}
                            size="sm"
                            tone={filter === s ? 'accent' : 'default'}
                            pressed={filter === s}
                            onClick={() => setFilter(s)}
                        >
                            {SENTIMENT_LABEL[s]} · {counts[s]}
                        </Chip>
                    ))}
                <span className="cmp-inbox-source">
                    <Icon name="sync" size={14} /> Synced from GetSales
                </span>
            </div>

            <div className="cmp-inbox-panes">
                <ul className="cmp-thread-list" aria-label="Conversations">
                    {shown.map((t) => {
                        const unread = !readThreads.includes(t.id)
                        const last = sent[t.id]?.at(-1)?.text ?? t.messages[t.messages.length - 1].text
                        return (
                            <li key={t.id}>
                                <Button
                                    variant="ghost"
                                    className="cmp-thread"
                                    data-active={open?.id === t.id || undefined}
                                    aria-current={open?.id === t.id ? 'true' : undefined}
                                    onClick={() => setOpenId(t.id)}
                                >
                                    <Avatar type="client" initials={t.lead.initials} size="sm" alt="" />
                                    <span className="cmp-thread-copy">
                                        <span className="cmp-thread-top">
                                            <span className="cmp-thread-name">{t.lead.name}</span>
                                            {unread && <span className="cmp-unread" aria-label="Unread" />}
                                        </span>
                                        <span className="cmp-muted cmp-thread-meta">
                                            {t.lead.company}
                                            {showCampaign ? ` · ${t.campaignName.split(' · ')[0]}` : ''}
                                        </span>
                                        <span className="cmp-thread-snippet">{last}</span>
                                    </span>
                                </Button>
                            </li>
                        )
                    })}
                </ul>

                {open && (
                    <section className="cmp-thread-view" aria-label={`Conversation with ${open.lead.name}`}>
                        <header className="cmp-thread-header">
                            <Avatar type="client" initials={open.lead.initials} size="md" alt="" />
                            <div className="cmp-thread-copy">
                                <span className="cmp-sender-name">{open.lead.name}</span>
                                <span className="cmp-muted">
                                    {open.lead.title} · {open.lead.company}
                                </span>
                                <span className="cmp-market cmp-muted">
                                    <CircleFlag code={open.lead.countryCode} size="xs" /> {open.lead.country} · {open.lead.companySize}
                                </span>
                            </div>
                            <div className="cmp-thread-tags">
                                <Chip size="sm" tone={SENTIMENT_TONE[open.sentiment]}>{SENTIMENT_LABEL[open.sentiment]}</Chip>
                                {showCampaign && (
                                    <Link href={`/automation/campaigns/${open.campaignId}`} className="cmp-link">
                                        {open.campaignName.split(' · ')[0]} campaign
                                    </Link>
                                )}
                            </div>
                        </header>

                        <div className="cmp-thread-messages" ref={messagesRef}>
                            {open.messages.map((m) => (
                                <div key={m.id} className="cmp-msg">
                                    <span className="cmp-msg-time">{m.day !== null ? dayLabel(m.day) : ''}</span>
                                    <ChatMessage
                                        type={m.from === 'us' ? 'sent' : 'received'}
                                        avatarType="client"
                                        avatarInitials={m.from === 'us' ? sender?.initials ?? 'ME' : open.lead.initials}
                                        fluid
                                    >
                                        {m.text}
                                    </ChatMessage>
                                </div>
                            ))}
                            {(sent[open.id] ?? []).map((m) => (
                                <div key={m.id} className="cmp-msg">
                                    <span className="cmp-msg-time">
                                        {new Date(m.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                    <ChatMessage type="sent" avatarType="client" avatarInitials={sender?.initials ?? 'ME'} fluid>
                                        {m.text}
                                    </ChatMessage>
                                </div>
                            ))}
                        </div>

                        <div className="cmp-composer">
                            <ChatComposer
                                fluid
                                placeholder={`Reply to ${open.lead.name.split(' ')[0]} on LinkedIn`}
                                onSend={(text) => {
                                    if (text.trim()) sendMessage(open.id, text)
                                }}
                            />
                        </div>
                    </section>
                )}
            </div>
        </div>
    )
}
