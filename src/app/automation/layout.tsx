'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Sidebar } from '@/components/ui/Sidebar'

// Automation section layout — wraps all /automation/* pages with the sidebar.
// activeId is derived from the pathname so the correct nav item is highlighted.

const PATH_TO_NAV_ID: Record<string, string> = {
    '/automation/dashboard':      'dashboard',
    '/automation/inbox':          'inbox',
    '/automation/contacts':       'contacts',
    '/automation/automation':     'automation',
    '/automation/connect-senders': 'connect-senders',
    '/automation/accounts':       'target-accounts',
    '/automation/builder':        'automation',  // builder keeps automation nav active
}

// Dynamic routes: match by prefix
function getNavId(pathname: string): string {
    if (pathname.startsWith('/automation/contacts')) return 'contacts'
    if (pathname.startsWith('/automation/accounts')) return 'target-accounts'
    return PATH_TO_NAV_ID[pathname] ?? 'dashboard'
}

const NAV_ID_TO_PATH: Record<string, string> = {
    'dashboard':       '/automation/dashboard',
    'inbox':           '/automation/inbox',
    'contacts':        '/automation/contacts',
    'automation':      '/automation/automation',
    'connect-senders': '/automation/connect-senders',
    'target-accounts': '/automation/accounts',
}

export default function AutomationLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()
    const activeId = getNavId(pathname)

    function handleSelect(id: string) {
        const path = NAV_ID_TO_PATH[id]
        if (path) router.push(path)
    }

    return (
        <div style={{ display: 'flex', height: '100vh', backgroundColor: '#fbfaff', overflow: 'hidden' }}>
            <Sidebar
                activeId={activeId}
                onSelect={handleSelect}
                accountType="free"
                userName="Fura"
            />
            <main style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                {children}
            </main>
        </div>
    )
}
