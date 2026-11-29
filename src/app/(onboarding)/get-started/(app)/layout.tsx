'use client'

import { usePathname, useRouter } from 'next/navigation'
import { AppShell } from '@/components/ui/AppShell'
import { useOnboarding } from '@/lib/onboarding/store'
import { APP_PATHS } from '@/lib/navigation'

/**
 * Shell for the signed-in part of onboarding — the GTM report and Target
 * settings — so the first thing a new user sees is the real application.
 */

export default function OnboardingAppLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const pathname = usePathname()
    const unlocked = useOnboarding((s) => s.unlocked)
    const userName = useOnboarding((s) => s.user?.name.split(' ')[0])

    const activeId = pathname.startsWith('/get-started/target-settings')
        ? 'target-settings'
        : 'gtm-report'

    function handleSelect(id: string) {
        const path = APP_PATHS[id]
        if (id === 'gtm-report' || id === 'target-settings') {
            router.push(path)
            return
        }
        // Everything else in the nav belongs to the paid product.
        router.push(unlocked ? (path ?? '/get-started/preview') : '/get-started/checkout')
    }

    return (
        <AppShell
            activeId={activeId}
            defaultCompany="vispera"
            accountType={unlocked ? 'pro' : 'free'}
            userName={userName ?? 'You'}
            onSelect={handleSelect}
        >
            {children}
        </AppShell>
    )
}
