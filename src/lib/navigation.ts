/**
 * Sidebar destinations for a customer who has unlocked their report. The GTM
 * pages live under /get-started, the outreach tools under /automation, and the
 * sidebar treats them as one app.
 */
export const APP_PATHS: Record<string, string> = {
    'gtm-report': '/get-started/preview',
    'target-settings': '/get-started/target-settings',
    dashboard: '/automation/dashboard',
    inbox: '/automation/inbox',
    contacts: '/automation/contacts',
    automation: '/automation/automation',
    'connect-senders': '/automation/connect-senders',
    'target-accounts': '/automation/accounts',
}

/** Which sidebar item a pathname belongs to. */
export function navIdForPath(pathname: string): string {
    if (pathname.startsWith('/get-started/target-settings')) return 'target-settings'
    if (pathname.startsWith('/get-started')) return 'gtm-report'
    if (pathname.startsWith('/automation/contacts')) return 'contacts'
    if (pathname.startsWith('/automation/accounts')) return 'target-accounts'
    if (pathname.startsWith('/automation/inbox')) return 'inbox'
    if (pathname.startsWith('/automation/connect-senders')) return 'connect-senders'
    // The builder, launch flow and campaign pages all sit under Campaigns.
    if (
        pathname.startsWith('/automation/automation') ||
        pathname.startsWith('/automation/builder') ||
        pathname.startsWith('/automation/launch') ||
        pathname.startsWith('/automation/campaigns')
    ) {
        return 'automation'
    }
    return 'dashboard'
}
