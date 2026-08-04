// Mock data for Contact lists feature

export type ContactListStatus = 'complete' | 'in-progress'

export interface ContactList {
    id: string
    name: string
    dateAdded: string
    status: ContactListStatus
    contacts: number
    companies: number
    tags: string[]
}

export interface Contact {
    id: string
    name: string
    initials: string
    title: string
    company: string
    linkedinUrl: string
    score: number
    lastActivity: string
}

export const MOCK_CONTACT_LISTS: ContactList[] = [
    {
        id: 'list-1',
        name: 'Abby campaign',
        dateAdded: '10 Apr 2026',
        status: 'complete',
        contacts: 1224,
        companies: 887,
        tags: ['Gosha', 'First'],
    },
    {
        id: 'list-2',
        name: 'Abby campaign',
        dateAdded: '10 Apr 2026',
        status: 'in-progress',
        contacts: 1224,
        companies: 887,
        tags: ['Gosha', 'First'],
    },
]

const MOCK_CONTACTS_BY_LIST: Record<string, { name: string; contacts: Contact[] }> = {
    'list-1': {
        name: 'Abby CIS',
        contacts: [
            { id: 'c1', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
            { id: 'c2', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
            { id: 'c3', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
            { id: 'c4', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
            { id: 'c5', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
            { id: 'c6', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
            { id: 'c7', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
        ],
    },
    'list-2': {
        name: 'CIS Abby',
        contacts: [
            { id: 'c1', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
            { id: 'c2', name: 'Name Surname', initials: 'NS', title: 'Head of Product', company: 'Company name', linkedinUrl: 'company name', score: 96, lastActivity: 'Apr 10 2026' },
        ],
    },
}

export function getMockContactList(id: string) {
    return MOCK_CONTACTS_BY_LIST[id] ?? null
}
