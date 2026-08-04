'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { StatCard } from '@/components/ui/StatCard'
import { AccountTable } from '@/components/automation/AccountTable'
import { MOCK_ACCOUNTS, MOCK_ACCOUNT_STATS, ACCOUNT_TABS, filterAccounts } from '@/lib/mock-data/accounts'

// API: replace MOCK_ACCOUNTS with useSWR('/api/automation/accounts', fetcher)

export default function AccountsPage() {
    const [activeTab, setActiveTab] = useState('all')

    const filtered = useMemo(
        () => filterAccounts(MOCK_ACCOUNTS, activeTab),
        [activeTab]
    )

    const stats = MOCK_ACCOUNT_STATS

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
            {/* Page header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--spacing-m)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
                    <h1 style={{
                        fontSize: 'var(--text-h3-size)',
                        fontWeight: 'var(--text-h3-weight)',
                        lineHeight: 'var(--text-h3-lh)',
                        color: '#2e2a41',
                        margin: 0,
                    }}>
                        Account book
                    </h1>
                    <p style={{
                        fontSize: 'var(--text-body-default-size)',
                        lineHeight: 'var(--text-body-default-lh)',
                        color: '#2e2a41',
                        margin: 0,
                    }}>
                        Track and manage your target accounts
                    </p>
                </div>

                <Button
                    variant="primary"
                    onClick={() => console.log('add account')}
                    style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', flexShrink: 0 }}
                >
                    <Icon name="add" size={24} />
                    Account
                </Button>
            </div>

            {/* Stat cards */}
            <div style={{ display: 'flex', gap: 'var(--spacing-m)', alignItems: 'stretch' }}>
                <StatCard value={stats.inBook} label="In book" />
                <StatCard value={stats.meanFit} label="Mean fit" />
                <StatCard value={stats.regenerating} label="Regenerating" />
                <StatCard value={stats.stale} label="Stale" />
            </div>

            {/* Tab bar + table */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #e9e5ff' }}>
                    {ACCOUNT_TABS.map(tab => {
                        const isActive = activeTab === tab.id
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                style={{
                                    padding: '12px 16px',
                                    fontSize: 'var(--text-caption-lg-size)',
                                    lineHeight: 'var(--text-caption-lg-lh)',
                                    fontFamily: '"Google Sans Flex", sans-serif',
                                    fontWeight: isActive ? 500 : 400,
                                    color: isActive ? '#7b61ff' : '#7e7c8b',
                                    borderTop: 'none',
                                    borderLeft: 'none',
                                    borderRight: 'none',
                                    borderBottom: isActive ? '2px solid #7b61ff' : '2px solid transparent',
                                    background: 'none',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    transition: 'color 120ms, border-color 120ms',
                                }}
                            >
                                {tab.label} <span style={{ color: isActive ? '#7b61ff' : '#c7bfe9', marginLeft: 4 }}>{tab.count}</span>
                            </button>
                        )
                    })}
                </div>

                <div style={{ marginTop: 'var(--spacing-l)' }}>
                    <AccountTable accounts={filtered} />
                </div>
            </div>
        </div>
    )
}
