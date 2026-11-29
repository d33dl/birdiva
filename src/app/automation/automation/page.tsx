'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { CampaignTable } from '@/components/automation/CampaignTable'
import { NewCampaignDrawer, type CampaignTemplateId } from '@/components/automation/NewCampaignDrawer'
import { MOCK_CAMPAIGNS_LIST } from '@/lib/mock-data/campaigns'
import { CampaignsBoard } from '@/components/campaigns/CampaignsBoard'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'

// API: replace MOCK_CAMPAIGNS_LIST with:
// const { data: campaigns } = useSWR('/api/automation/campaigns/list', fetcher)

export default function AutomationPage() {
    const session = useCustomerSession()
    if (!session.ready) return null
    // A customer sees the campaigns their report produced; the admin demo keeps the table.
    return session.active ? <CampaignsBoard /> : <AdminCampaigns />
}

function AdminCampaigns() {
    const router = useRouter()
    const [drawerOpen, setDrawerOpen] = useState(false)

    function handleSelectTemplate(id: CampaignTemplateId) {
        setDrawerOpen(false)
        router.push(`/automation/builder?template=${id}`)
    }

    return (
        <div style={{
            paddingTop: 'var(--spacing-xxxl)',
            paddingRight: 'var(--spacing-xxxl)',
            paddingBottom: 'var(--spacing-xxxl)',
            paddingLeft: 'var(--spacing-m)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-xxxl)',
            fontFamily: '"Google Sans Flex", sans-serif',
            minHeight: '100%',
        }}>
            {/* ── Page header ── */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--spacing-m)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
                    <h1 style={{
                        fontSize: 'var(--text-h3-size)',
                        fontWeight: 'var(--text-h3-weight)',
                        lineHeight: 'var(--text-h3-lh)',
                        color: '#2e2a41',
                        margin: 0,
                    }}>
                        Campaign automation builder
                    </h1>
                    <p style={{
                        fontSize: 'var(--text-body-default-size)',
                        lineHeight: 'var(--text-body-default-lh)',
                        color: '#2e2a41',
                        margin: 0,
                    }}>
                        Create LinkedIn or Email automation
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={() => setDrawerOpen(true)}
                    style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', flexShrink: 0 }}
                >
                    <Icon name="add" size={24} />
                    New campaign
                </Button>
            </div>

            {/* ── Campaign table ── */}
            <CampaignTable campaigns={MOCK_CAMPAIGNS_LIST} />

            {/* ── New campaign drawer ── */}
            <NewCampaignDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                onSelectTemplate={handleSelectTemplate}
            />
        </div>
    )
}
