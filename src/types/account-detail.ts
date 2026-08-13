import type { AccountVerdict } from './accounts'

export interface ReportMeta {
    id: string
    companyName: string
    initials: string
    version: number
    date: string
    window: string
    confidence: number
    confidenceMax: number
    confidenceLabel: string
    fitScore: number
    verdict: AccountVerdict
    thesis: string
}

export type SectionStatus = 'carry' | 'regenerating'

export interface ReportSectionDef {
    key: string
    number: string
    title: string
    status: SectionStatus
    oneLiner: string
}

export interface IndustryRow {
    icon: string
    vertical: string
    regulatory: string
    competitive: string
    operationalPain: string
    budget: string
    techMaturity: string
    growth: string
    verdict: string
}

export interface IndustryData {
    selected: { icon: string; name: string }[]
    selectionBasis: string
    selectionBasisSources: number[]
    strongestDriver: string
    strongestDriverSources: number[]
    rows: IndustryRow[]
}

export interface TargetAccountRow {
    rank: number
    name: string
    initials: string
    vertical: string
    tag: string
    composite: number
    tier: 1 | 2
    hq: string
    hqCountryCode: string
    employees: string
    thesis: string
}

export interface OutreachMessage {
    number: number
    total: number
    text: string
    charCount: number
    charLimit: number
}

export interface OutreachCadence {
    id: string
    account: string
    recipient: string
    role: string
    messages: OutreachMessage[]
}

export interface PropertyRow {
    label: string
    value: string | string[]
    sources?: number[]
}

export interface CompetitorRow {
    tier: string
    players: string
    position: string
}

export interface ProductCompetitiveData {
    properties: PropertyRow[]
    estimatedAcv: string
    switchingCost: string
    competitors: CompetitorRow[]
}

export interface GeoClusterRow {
    priority: number
    cluster: string
    whyNow: string
    datedHook: string
    effort: string
}

export interface GeographyData {
    oneLiner: string
    marketCount: number
    clientConstraint: string
    properties: PropertyRow[]
    clusters: GeoClusterRow[]
    watchlistCountries: { code: string; name: string }[]
}

export interface AccountDetail {
    meta: ReportMeta
    sections: ReportSectionDef[]
    industries: IndustryData
    targetAccounts: TargetAccountRow[]
    cadences: OutreachCadence[]
    nextSteps: string[]
    executiveSummary: string[]
    headline: string
    productCompetitive: ProductCompetitiveData
    segmentProperties: PropertyRow[]
    geography: GeographyData
}
