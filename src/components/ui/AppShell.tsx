'use client'

import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'

export interface AppShellProps {
    /** Sidebar nav item to highlight. */
    activeId: string
    /** Which account the sidebar opens in. 'birdiva' is the admin view. */
    defaultCompany?: 'birdiva' | 'vispera'
    onSelect?: (id: string) => void
    accountType?: 'free' | 'pro'
    userName?: string
    children: ReactNode
}

/**
 * Application frame: fixed sidebar on the left, scrollable main region on the right.
 * Used by /automation/* and by the onboarding GTM preview.
 */
export function AppShell({
    activeId,
    defaultCompany,
    onSelect,
    accountType = 'free',
    userName = 'Fura',
    children,
}: AppShellProps) {
    return (
        <div style={{ display: 'flex', height: '100vh', backgroundColor: '#fbfaff', overflow: 'hidden' }}>
            <Sidebar
                activeId={activeId}
                defaultCompany={defaultCompany}
                onSelect={onSelect}
                accountType={accountType}
                userName={userName}
            />
            <main style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                {children}
            </main>
        </div>
    )
}
