'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { CampaignSchedule, CampaignView, Sender, StoredCampaign } from './types'

/** Safe defaults for a fresh LinkedIn account (well under LinkedIn's weekly cap). */
export const DEFAULT_SCHEDULE: CampaignSchedule = {
    dailyLimit: 20,
    days: ['mon', 'tue', 'wed', 'thu', 'fri'],
    startHour: 9,
    endHour: 17,
    timezone: 'Europe/Berlin',
}

export interface SentMessage {
    id: string
    text: string
    at: number
}

interface CampaignsState {
    senders: Sender[]
    campaigns: StoredCampaign[]
    /** Leads the user removed from a draft's list before launch, by draft id. */
    draftExclusions: Record<string, string[]>
    /** Last schedule used, offered again next time. */
    schedule: CampaignSchedule
    /** Replies the user sent from the inbox, by thread id. */
    sent: Record<string, SentMessage[]>
    readThreads: string[]
    hydrated: boolean

    connectSender: (sender: Omit<Sender, 'id' | 'connectedAt'>) => Sender
    removeSender: (id: string) => void
    setDraftExclusions: (draftId: string, leadIds: string[]) => void
    setSchedule: (schedule: CampaignSchedule) => void
    /** Starts the given campaigns now. Drafts from the report are stored as they launch. */
    launch: (campaigns: CampaignView[], schedule: CampaignSchedule) => string[]
    pause: (id: string) => void
    resume: (id: string) => void
    /** Starts the next version with a fresh list; returns its id. */
    refreshPipeline: (id: string, learnings: string[], leadCount: number) => string | null
    sendMessage: (threadId: string, text: string) => void
    markRead: (threadId: string) => void
    markHydrated: () => void
    reset: () => void
}

const fresh = () => ({
    senders: [] as Sender[],
    campaigns: [] as StoredCampaign[],
    draftExclusions: {} as Record<string, string[]>,
    schedule: DEFAULT_SCHEDULE,
    sent: {} as Record<string, SentMessage[]>,
    readThreads: [] as string[],
})

const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

/** Strip the view-only fields before storing. */
function toStored(view: CampaignView): StoredCampaign {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { phase, isDraft, ...stored } = view
    return stored
}

export const useCampaigns = create<CampaignsState>()(
    persist(
        (set, get) => ({
            ...fresh(),
            hydrated: false,

            connectSender: (input) => {
                const sender: Sender = { ...input, id: newId('snd'), connectedAt: Date.now() }
                set((s) => ({ senders: [...s.senders, sender] }))
                return sender
            },
            removeSender: (id) =>
                set((s) => ({
                    senders: s.senders.filter((x) => x.id !== id),
                    campaigns: s.campaigns.map((c) => ({ ...c, senderIds: c.senderIds.filter((x) => x !== id) })),
                })),
            setDraftExclusions: (draftId, leadIds) =>
                set((s) => {
                    const stored = s.campaigns.find((c) => c.id === draftId)
                    if (stored) {
                        return {
                            campaigns: s.campaigns.map((c) => (c.id === draftId ? { ...c, excludedLeadIds: leadIds } : c)),
                        }
                    }
                    return { draftExclusions: { ...s.draftExclusions, [draftId]: leadIds } }
                }),
            setSchedule: (schedule) => set({ schedule }),

            launch: (views, schedule) => {
                const now = Date.now()
                const senderIds = get().senders.map((x) => x.id)
                const ids: string[] = []
                set((s) => {
                    let campaigns = [...s.campaigns]
                    for (const view of views) {
                        const launched: StoredCampaign = {
                            ...toStored(view),
                            // Report drafts get a permanent id when they become real.
                            id: view.isDraft && !s.campaigns.some((c) => c.id === view.id) ? newId('cmp') : view.id,
                            status: 'live',
                            launchedAt: now,
                            resumedAt: now,
                            activeMs: 0,
                            schedule,
                            senderIds,
                        }
                        ids.push(launched.id)
                        const existing = campaigns.findIndex((c) => c.id === view.id)
                        if (existing >= 0) campaigns[existing] = launched
                        else campaigns = [...campaigns, launched]
                    }
                    return { campaigns, schedule }
                })
                return ids
            },
            pause: (id) =>
                set((s) => ({
                    campaigns: s.campaigns.map((c) =>
                        c.id === id && c.status === 'live'
                            ? {
                                  ...c,
                                  status: 'paused',
                                  activeMs: c.activeMs + (c.resumedAt ? Date.now() - c.resumedAt : 0),
                                  resumedAt: null,
                              }
                            : c
                    ),
                })),
            resume: (id) =>
                set((s) => ({
                    campaigns: s.campaigns.map((c) =>
                        c.id === id && c.status === 'paused' ? { ...c, status: 'live', resumedAt: Date.now() } : c
                    ),
                })),
            refreshPipeline: (id, learnings, leadCount) => {
                const parent = get().campaigns.find((c) => c.id === id)
                if (!parent || parent.supersededBy) return parent?.supersededBy ?? null
                const version = parent.version + 1
                const child: StoredCampaign = {
                    ...parent,
                    id: newId('cmp'),
                    name: parent.name.replace(/ · v\d+$/, '') + ` · v${version}`,
                    version,
                    parentId: parent.id,
                    supersededBy: null,
                    status: 'draft',
                    createdAt: Date.now(),
                    launchedAt: null,
                    activeMs: 0,
                    resumedAt: null,
                    leadSeed: `${parent.icpKey}:v${version}:${Date.now().toString(36)}`,
                    leadCount,
                    excludedLeadIds: [],
                    learnings,
                }
                set((s) => ({
                    campaigns: [
                        ...s.campaigns.map((c) => (c.id === id ? { ...c, supersededBy: child.id } : c)),
                        child,
                    ],
                }))
                return child.id
            },
            sendMessage: (threadId, text) =>
                set((s) => ({
                    sent: {
                        ...s.sent,
                        [threadId]: [...(s.sent[threadId] ?? []), { id: newId('msg'), text: text.trim(), at: Date.now() }],
                    },
                })),
            markRead: (threadId) =>
                set((s) => (s.readThreads.includes(threadId) ? s : { readThreads: [...s.readThreads, threadId] })),
            markHydrated: () => set({ hydrated: true }),
            reset: () => set(fresh()),
        }),
        {
            name: 'birdiva-campaigns',
            storage: createJSONStorage(() => localStorage),
            partialize: ({ senders, campaigns, draftExclusions, schedule, sent, readThreads }) => ({
                senders,
                campaigns,
                draftExclusions,
                schedule,
                sent,
                readThreads,
            }),
            onRehydrateStorage: () => (state) => state?.markHydrated(),
        }
    )
)
