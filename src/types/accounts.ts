export type AccountVerdict = 'hunt' | 'warm' | 'backlog'
export type BriefStatus = 'fresh' | 'edited' | 'drafting' | 'awaiting'

export interface AccountRow {
    id: string
    name: string
    initials: string
    verdict: AccountVerdict
    fitScore: number | null
    trigger: string
    briefStatus: BriefStatus
    briefVersion: number
    window: string
    owner: string | null
    stale: boolean
}

export interface AccountStats {
    inBook: number
    meanFit: number
    regenerating: number
    stale: number
}
