// Onboarding flow — shared types.
// Prototype: no persistence beyond the browser session, no uploads leave the client.

export interface DeckSource {
    kind: 'deck'
    filename: string
    size: number
}

export interface WebsiteSource {
    kind: 'website'
    /** Normalised, always absolute: "https://acme.com" */
    url: string
    /** Bare ASCII host, punycode for international domains: "xn--mnchen-3ya.de" */
    host: string
    /**
     * Host as the user typed it, so international domains display as "münchen.de"
     * rather than their punycode form.
     */
    displayHost: string
}

export type OnboardingSource = DeckSource | WebsiteSource

export type FlowStep = 'source' | 'sign-in' | 'confirm' | 'generating' | 'preview'

export interface GenerationStage {
    key: string
    label: string
    /** Milliseconds this stage occupies in the scripted run. */
    duration: number
}
