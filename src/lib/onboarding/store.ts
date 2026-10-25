'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { DeckSource, OnboardingSource } from './types'
import { DEFAULT_TARGETING, type TargetSettings } from './targeting'
import { buildSummary } from '@/lib/mock-data/onboarding'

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
    markGenerated: () => void
    unlock: (plan: string) => void
    markHydrated: () => void
    reset: () => void
}

export const useOnboarding = create<OnboardingState>()(
    persist(
        (set) => ({
            source: null,
            user: null,
            prompt: DEFAULT_PROMPT,
            summary: '',
            targeting: DEFAULT_TARGETING,
            supportingDecks: [],
            generatedWith: null,
            generatedWithDecks: null,
            generationStartedAt: null,
            hasGenerated: false,
            unlocked: false,
            plan: null,
            hydrated: false,

            // A new deck or link starts a fresh run: nothing from the previous
            // one (sign-in, generated report, subscription) may carry over.
            setSource: (source) =>
                set({
                    source,
                    user: null,
                    prompt: DEFAULT_PROMPT,
                    // Seeded here so the user can clear the field and keep it clear.
                    summary: buildSummary(source).join('\n\n'),
                    targeting: DEFAULT_TARGETING,
                    supportingDecks: [],
                    generatedWith: null,
                    generatedWithDecks: null,
                    generationStartedAt: null,
                    hasGenerated: false,
                    unlocked: false,
                    plan: null,
                }),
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

            // Snapshot the inputs so later edits can be detected as stale.
            markGenerated: () =>
                set((state) => ({
                    hasGenerated: true,
                    generationStartedAt: null,
                    generatedWith: state.targeting,
                    generatedWithDecks: state.supportingDecks,
                })),
            unlock: (plan) => set({ unlocked: true, plan }),
            markHydrated: () => set({ hydrated: true }),
            reset: () =>
                set({
                    source: null,
                    user: null,
                    prompt: DEFAULT_PROMPT,
                    summary: '',
                    targeting: DEFAULT_TARGETING,
                    supportingDecks: [],
                    generatedWith: null,
                    generatedWithDecks: null,
                    generationStartedAt: null,
                    hasGenerated: false,
                    unlocked: false,
                    plan: null,
                }),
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
            }),
            // Runs on the client once the stored value is read back, so pages can
            // avoid redirecting before they know the real state.
            onRehydrateStorage: () => (state) => state?.markHydrated(),
        }
    )
)
