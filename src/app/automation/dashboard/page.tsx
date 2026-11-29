'use client'

import { useState, useMemo, Suspense } from 'react'
import { DashboardEmptyState } from '@/components/dashboard/DashboardEmptyState'
import { DashboardFrame, DashboardOverview } from '@/components/dashboard/DashboardView'
import { MOCK_CAMPAIGNS, MOCK_DASHBOARD_DATA, getMockDataForCampaign } from '@/lib/mock-data/dashboard'
import { defaultDateRange } from '@/lib/campaigns/dates'
import type { DateRange } from '@/types/dashboard'
import { CustomerDashboard } from '@/components/campaigns/CustomerDashboard'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
    const session = useCustomerSession()
    if (!session.ready) return null
    // A customer sees their own campaigns; without a report the admin demo data shows.
    return session.active ? (
        <Suspense fallback={null}>
            <CustomerDashboard />
        </Suspense>
    ) : (
        <AdminDashboard />
    )
}

function AdminDashboard() {
    const [selectedCampaignId, setSelectedCampaignId] = useState<string>('all')
    // Only rendered after the stores load in the browser, so "today" matches the user's clock.
    const [dateRange, setDateRange] = useState<DateRange>(() => defaultDateRange())

    // Toggle this to preview the empty state during development.
    // In production: derive from data.senders.length === 0.
    const isEmpty = false

    // Derive displayed data from selection
    // API: replace with useSWR/react-query call:
    //   GET /api/automation/dashboard?campaignId=...&from=...&to=...
    const data = useMemo(() => {
        if (selectedCampaignId === 'all') return MOCK_DASHBOARD_DATA
        return getMockDataForCampaign(selectedCampaignId)
    }, [selectedCampaignId])

    return (
        <DashboardFrame subtitle="Check your latest campaign performance here">
            {isEmpty ? (
                <DashboardEmptyState onCreateCampaign={() => console.log('navigate to automation builder')} />
            ) : (
                // API: GET /api/automation/campaigns → Campaign[] (selector options)
                <DashboardOverview
                    campaignOptions={[{ value: 'all', label: 'All campaigns' }, ...MOCK_CAMPAIGNS.map(c => ({ value: c.id, label: c.name }))]}
                    selectedCampaign={selectedCampaignId}
                    onCampaignChange={setSelectedCampaignId}
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    totals={data.totalStats}
                    chartData={data.chartData}
                    senders={data.senders}
                />
            )}
        </DashboardFrame>
    )
}
