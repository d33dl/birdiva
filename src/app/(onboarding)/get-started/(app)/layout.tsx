'use client'

import { usePathname, useRouter } from 'next/navigation'
import { AppShell } from '@/components/ui/AppShell'
import { useOnboarding } from '@/lib/onboarding/store'

/**
 * Shell for the signed-in part of onboarding — the GTM report and Target
 * settings — so the first thing a new user sees is the real application.
 */
const NAV_TO_PATH: Record<string, string> = {
    'gtm-report': '/get-started/preview',
    'target-settings': '/get-started/target-settings',
}

export default function OnboardingAppLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const pathname = usePathname()
    const unlocked = useOnboarding((s) => s.unlocked)

    const activeId = pathname.startsWith('/get-started/target-settings')
        ? 'target-settings'
        : 'gtm-report'

    function handleSelect(id: string) {
        const path = NAV_TO_PATH[id]
        // Everything else in the nav belongs to the paid product.
        router.push(path ?? (unlocked ? '/get-started/preview' : '/get-started/checkout'))
    }

    return (
        <AppShell
            activeId={activeId}
            defaultCompany="vispera"
            accountType={unlocked ? 'pro' : 'free'}
            onSelect={handleSelect}
        >
            {children}
        </AppShell>
    )
}
