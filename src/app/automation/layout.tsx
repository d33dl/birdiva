'use client'

import { usePathname, useRouter } from 'next/navigation'
import { AppShell } from '@/components/ui/AppShell'
import { APP_PATHS, navIdForPath } from '@/lib/navigation'
import { useCustomerSession } from '@/lib/campaigns/useCampaignViews'

// Automation section layout — wraps all /automation/* pages with the sidebar.
//
// A customer who has unlocked their GTM report sees their own account here
// (company, plan, campaigns). Without one, the section shows the admin demo data.

export default function AutomationLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()
    const session = useCustomerSession()
    const activeId = navIdForPath(pathname)

    function handleSelect(id: string) {
        const path = APP_PATHS[id]
        if (!path) return
        // GTM pages exist only for a customer with a report.
        if (!session.active && path.startsWith('/get-started')) return
        router.push(path)
    }

    // Both stores load from the browser; wait so the shell does not flash the wrong account.
    if (!session.ready) {
        return <div style={{ height: '100vh', backgroundColor: '#fbfaff' }} />
    }

    return session.active ? (
        <AppShell
            key="customer"
            activeId={activeId}
            onSelect={handleSelect}
            defaultCompany="vispera"
            accountType="pro"
            userName={session.user?.name.split(' ')[0] ?? 'You'}
        >
            {children}
        </AppShell>
    ) : (
        <AppShell key="admin" activeId={activeId} onSelect={handleSelect} accountType="free" userName="Fura">
            {children}
        </AppShell>
    )
}
