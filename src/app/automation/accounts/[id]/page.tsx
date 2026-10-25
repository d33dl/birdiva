'use client'

import { use } from 'react'
import { AccountReport } from '@/components/account-detail/AccountReport'
import { getAccountDetail } from '@/lib/mock-data/account-detail'

export default function AccountDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    return <AccountReport data={getAccountDetail(id)} />
}
