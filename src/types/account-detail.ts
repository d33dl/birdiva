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
    rank: number
    vertical: string
    verdict: 'Selected' | 'Cut'
    reason: string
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

export interface AccountDetail {
    meta: ReportMeta
    sections: ReportSectionDef[]
    industries: IndustryRow[]
    targetAccounts: TargetAccountRow[]
    cadences: OutreachCadence[]
    nextSteps: string[]
    executiveSummary: string[]
}
