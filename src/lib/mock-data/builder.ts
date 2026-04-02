export interface ContactListItem {
  id: string
  name: string
  linkedInContacts: number
  companies: number
}

export interface SenderProfile {
  id: string
  name: string
  avatarUrl: string | null
  company: string
}

export const CONTACT_LISTS: ContactListItem[] = [
  { id: 'cl1', name: 'Outbound Q1 2026',        linkedInContacts: 1240, companies: 186 },
  { id: 'cl2', name: 'Series B Founders',        linkedInContacts: 340,  companies: 212 },
  { id: 'cl3', name: 'HR Tech Leaders EU',       linkedInContacts: 890,  companies: 134 },
  { id: 'cl4', name: 'Enterprise CTO Prospects', linkedInContacts: 560,  companies: 89  },
  { id: 'cl5', name: 'Warm Intros — VC Network', linkedInContacts: 178,  companies: 64  },
]

export const SENDER_PROFILES: SenderProfile[] = [
  { id: 's1', name: 'Alexandra Johnson', avatarUrl: '/avatars/avatar-round-1.png', company: 'TechScale Inc.'   },
  { id: 's2', name: 'Marcus Rivera',     avatarUrl: '/avatars/avatar-round.png',   company: 'GrowthLabs'       },
  { id: 's3', name: 'Priya Sharma',      avatarUrl: '/avatars/avatar-round-2.png', company: 'Nexgen Solutions' },
  { id: 's4', name: 'Tom Eriksson',      avatarUrl: '/avatars/avatar-round4.png',  company: 'Nordic Ventures'  },
]
