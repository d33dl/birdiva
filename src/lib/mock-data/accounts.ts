import type { AccountRow, AccountStats } from '@/types/accounts'

export const MOCK_ACCOUNTS: AccountRow[] = [
    { id: 'a1', name: 'NucFinder',       initials: 'N',  verdict: 'hunt',    fitScore: 78,   trigger: 'High-fit report ready',                     briefStatus: 'fresh',    briefVersion: 2, window: '540d',        owner: null,  stale: false },
    { id: 'a2', name: 'DK Studio',       initials: 'DS', verdict: 'hunt',    fitScore: 84,   trigger: 'High-fit report ready',                     briefStatus: 'fresh',    briefVersion: 1, window: '—',      owner: null,  stale: false },
    { id: 'a3', name: 'Bina',            initials: 'B',  verdict: 'hunt',    fitScore: 78,   trigger: 'High-fit report ready',                     briefStatus: 'fresh',    briefVersion: 1, window: '90d',         owner: null,  stale: false },
    { id: 'a4', name: 'Enterprise Innovation Consulting', initials: 'EI', verdict: 'backlog', fitScore: null, trigger: 'Offshore-wind contract awarded',           briefStatus: 'edited',   briefVersion: 1, window: '21d to RFP',  owner: 'TU',  stale: true  },
    { id: 'a5', name: 'SoterAI',         initials: 'S',  verdict: 'backlog', fitScore: null, trigger: 'Q3 earnings beat consensus',                briefStatus: 'edited',   briefVersion: 1, window: 'open',        owner: 'TU',  stale: true  },
    { id: 'a6', name: 'Maestra',         initials: 'M',  verdict: 'backlog', fitScore: null, trigger: 'CFO transition announced',                  briefStatus: 'edited',   briefVersion: 1, window: 'live',        owner: 'TU',  stale: true  },
    { id: 'a7', name: 'Two19',           initials: 'T',  verdict: 'backlog', fitScore: null, trigger: 'Northwind named in Fast Company 50',        briefStatus: 'drafting', briefVersion: 3, window: '7d to RFP',   owner: 'TU',  stale: true  },
    { id: 'a8', name: 'Bilions',         initials: 'B',  verdict: 'backlog', fitScore: null, trigger: 'VP of Procurement hired',                   briefStatus: 'edited',   briefVersion: 2, window: 'open',        owner: 'TU',  stale: true  },
    { id: 'a9', name: 'Yango',           initials: 'Y',  verdict: 'backlog', fitScore: null, trigger: 'H1 earnings call mentioned cost pressure',  briefStatus: 'edited',   briefVersion: 2, window: 'live',        owner: 'TU',  stale: true  },
    { id: 'a10', name: 'Acme Corp',      initials: 'AC', verdict: 'backlog', fitScore: null, trigger: 'Offshore-wind contract awarded',            briefStatus: 'edited',   briefVersion: 1, window: '21d to RFP',  owner: 'TU',  stale: true  },
]

export const MOCK_ACCOUNT_STATS: AccountStats = {
    inBook: MOCK_ACCOUNTS.length,
    meanFit: Math.round(
        MOCK_ACCOUNTS.filter(a => a.fitScore !== null).reduce((s, a) => s + a.fitScore!, 0) /
        MOCK_ACCOUNTS.filter(a => a.fitScore !== null).length
    ),
    regenerating: MOCK_ACCOUNTS.filter(a => a.briefStatus === 'drafting').length,
    stale: MOCK_ACCOUNTS.filter(a => a.stale).length,
}

export interface AccountTabDef {
    id: string
    label: string
    count: number
}

export const ACCOUNT_TABS: AccountTabDef[] = [
    { id: 'all',      label: 'All accounts',   count: MOCK_ACCOUNTS.length },
    { id: 'hunt',     label: 'Hunt',           count: MOCK_ACCOUNTS.filter(a => a.verdict === 'hunt').length },
    { id: 'warm',     label: 'Warm',           count: MOCK_ACCOUNTS.filter(a => a.verdict === 'warm').length },
    { id: 'backlog',  label: 'Backlog',        count: MOCK_ACCOUNTS.filter(a => a.verdict === 'backlog').length },
    { id: 'awaiting', label: 'Awaiting brief', count: MOCK_ACCOUNTS.filter(a => a.briefStatus === 'awaiting').length },
    { id: 'stale',    label: 'Stale',          count: MOCK_ACCOUNTS.filter(a => a.stale).length },
]

export function filterAccounts(accounts: AccountRow[], tabId: string): AccountRow[] {
    switch (tabId) {
        case 'hunt':     return accounts.filter(a => a.verdict === 'hunt')
        case 'warm':     return accounts.filter(a => a.verdict === 'warm')
        case 'backlog':  return accounts.filter(a => a.verdict === 'backlog')
        case 'awaiting': return accounts.filter(a => a.briefStatus === 'awaiting')
        case 'stale':    return accounts.filter(a => a.stale)
        default:         return accounts
    }
}
