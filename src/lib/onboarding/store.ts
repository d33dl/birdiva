'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { DeckSource, OnboardingSource } from './types'
import { DEFAULT_TARGETING, type TargetSettings } from './targeting'
import { newCommentId, type CommentAnchor, type ReportComment } from './comments'
import { buildSummary } from '@/lib/mock-data/onboarding'
import { useCampaigns } from '@/lib/campaigns/store'

/**
 * Default targeting brief shown in step 3. Users can edit it before generating.
 */
export const DEFAULT_PROMPT =
    'Mid-market companies in Central and Eastern Europe. Focus industries: financial services, healthcare, and automotive manufacturing.'

export interface MockUser {
    name: string
    email: string
    initials: string
}

interface OnboardingState {
    source: OnboardingSource | null
    user: MockUser | null
    prompt: string
    /** Product summary shown in step 3 — editable, so the user can correct it. */
    summary: string
    /** Structured targeting the GTM is generated from. */
    targeting: TargetSettings
    /** Extra decks added after the first run, as supporting material. */
    supportingDecks: DeckSource[]
    /** Snapshot of the targeting the current report was built with. */
    generatedWith: TargetSettings | null
    /** Snapshot of the supporting decks the current report was built with. */
    generatedWithDecks: DeckSource[] | null
    hasGenerated: boolean
    /** Epoch ms when the current generation run began, or null when idle. */
    generationStartedAt: number | null
    /** Set once a (mock) checkout completes — reveals the full report. */
    unlocked: boolean
    /** Plan id chosen at checkout. */
    plan: string | null
    /** Review comments waiting to be applied by the next regeneration. */
    comments: ReportComment[]
    /**
     * The comments a regeneration in flight is applying, captured when it was
     * requested — anything added while it runs stays pending for the next one.
     */
    regeneratingCommentIds: string[] | null
    /** Bumped on every regeneration after the first report. */
    reportVersion: number
    /** What the last regeneration applied, for the "regenerated" notice. */
    lastRegeneration: { version: number; commentCount: number } | null
    /** False until the persisted session has been read back on the client. */
    hydrated: boolean

    setSource: (source: OnboardingSource) => void
    clearSource: () => void
    signIn: (user: MockUser) => void
    signOut: () => void
    setPrompt: (prompt: string) => void
    setSummary: (summary: string) => void
    setTargeting: (targeting: TargetSettings) => void
    addSupportingDeck: (deck: DeckSource) => void
    removeSupportingDeck: (filename: string) => void
    startGeneration: () => void
    /** Starts a regeneration of an existing report, applying today's comments. */
    beginRegeneration: () => void
    markGenerated: () => void
    unlock: (plan: string) => void
    addComment: (anchor: CommentAnchor, body: string) => string
    updateComment: (id: string, body: string) => void
    removeComment: (id: string) => void
    clearComments: () => void
    dismissRegenerationNotice: () => void
    markHydrated: () => void
    reset: () => void
}

/** Everything a new run starts from. Used by both setSource and reset. */
function freshRun() {
    return {
        user: null,
        prompt: DEFAULT_PROMPT,
        targeting: DEFAULT_TARGETING,
        supportingDecks: [] as DeckSource[],
        generatedWith: null,
        generatedWithDecks: null,
        generationStartedAt: null,
        hasGenerated: false,
        unlocked: false,
        plan: null,
        comments: [] as ReportComment[],
        regeneratingCommentIds: null as string[] | null,
        reportVersion: 1,
        lastRegeneration: null,
    }
}

export const useOnboarding = create<OnboardingState>()(
    persist(
        (set) => ({
            ...freshRun(),
            source: null,
            summary: '',
            hydrated: false,

            // A new deck or link starts a fresh run: nothing from the previous
            // one (sign-in, generated report, subscription) may carry over.
            // A new deck or link starts a fresh run: nothing from the previous
            // one (sign-in, generated report, subscription, comments) may carry over.
            setSource: (source) => {
                // Campaigns belong to the run that built them.
                useCampaigns.getState().reset()
                set({
                    ...freshRun(),
                    source,
                    // Seeded here so the user can clear the field and keep it clear.
                    summary: buildSummary(source).join('\n\n'),
                })
            },
            clearSource: () => set({ source: null }),
            signIn: (user) => set({ user }),
            signOut: () => set({ user: null }),
            setPrompt: (prompt) => set({ prompt }),
            setSummary: (summary) => set({ summary }),
            setTargeting: (targeting) => set({ targeting }),
            addSupportingDeck: (deck) =>
                set((state) =>
                    state.supportingDecks.some((d) => d.filename === deck.filename)
                        ? state
                        : { supportingDecks: [...state.supportingDecks, deck] }
                ),
            removeSupportingDeck: (filename) =>
                set((state) => ({
                    supportingDecks: state.supportingDecks.filter((d) => d.filename !== filename),
                })),
            // Stamped when generation begins so the run survives a refresh or a
            // detour to another page — progress is derived from this, not local state.
            startGeneration: () => set({ generationStartedAt: Date.now() }),
            beginRegeneration: () =>
                set((state) => ({
                    generationStartedAt: Date.now(),
                    regeneratingCommentIds: state.comments.map((c) => c.id),
                })),

            // Snapshot the inputs so later edits can be detected as stale.
            // A regeneration (any run after the first) applies the comments that were
            // pending when it was requested; the report version moves on.
            markGenerated: () =>
                set((state) => {
                    const isRegeneration = state.hasGenerated
                    const applied = new Set(
                        isRegeneration ? (state.regeneratingCommentIds ?? state.comments.map((c) => c.id)) : []
                    )
                    const version = isRegeneration ? state.reportVersion + 1 : state.reportVersion
                    return {
                        hasGenerated: true,
                        generationStartedAt: null,
                        regeneratingCommentIds: null,
                        generatedWith: state.targeting,
                        generatedWithDecks: state.supportingDecks,
                        reportVersion: version,
                        comments: state.comments.filter((c) => !applied.has(c.id)),
                        lastRegeneration: isRegeneration
                            ? { version, commentCount: applied.size }
                            : state.lastRegeneration,
                    }
                }),
            unlock: (plan) => set({ unlocked: true, plan }),

            addComment: (anchor, body) => {
                const id = newCommentId()
                set((state) => ({
                    comments: [...state.comments, { ...anchor, id, body: body.trim(), createdAt: Date.now() }],
                }))
                return id
            },
            updateComment: (id, body) =>
                set((state) => ({
                    comments: state.comments.map((c) => (c.id === id ? { ...c, body: body.trim() } : c)),
                })),
            removeComment: (id) =>
                set((state) => ({ comments: state.comments.filter((c) => c.id !== id) })),
            clearComments: () => set({ comments: [] }),
            dismissRegenerationNotice: () => set({ lastRegeneration: null }),
            markHydrated: () => set({ hydrated: true }),
            reset: () => {
                useCampaigns.getState().reset()
                set({ ...freshRun(), source: null, summary: '' })
            },
        }),
        {
            name: 'birdiva-onboarding',
            // Device-scoped: a report the user paid for must survive a new tab, a
            // reopened link, and a browser restart. Cleared by "Start over".
            storage: createJSONStorage(() => localStorage),
            partialize: ({
                source,
                user,
                prompt,
                summary,
                targeting,
                supportingDecks,
                generatedWith,
                generatedWithDecks,
                generationStartedAt,
                hasGenerated,
                unlocked,
                plan,
                comments,
                regeneratingCommentIds,
                reportVersion,
                lastRegeneration,
            }) => ({
                source,
                user,
                prompt,
                summary,
                targeting,
                supportingDecks,
                generatedWith,
                generatedWithDecks,
                generationStartedAt,
                hasGenerated,
                unlocked,
                plan,
                comments,
                regeneratingCommentIds,
                reportVersion,
                lastRegeneration,
            }),
            // Runs on the client once the stored value is read back, so pages can
            // avoid redirecting before they know the real state.
            onRehydrateStorage: () => (state) => state?.markHydrated(),
        }
    )
)
