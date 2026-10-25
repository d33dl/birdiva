'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useOnboarding } from './store'

type Requirement = 'source' | 'user' | 'generated'

/**
 * Keeps people from deep-linking past a step they haven't completed.
 * Returns false until the persisted session has hydrated, so pages can hold
 * their render instead of flashing a redirect.
 */
export function useFlowGuard(requires: Requirement[]): boolean {
    const router = useRouter()
    const hydrated = useOnboarding((s) => s.hydrated)
    const source = useOnboarding((s) => s.source)
    const user = useOnboarding((s) => s.user)
    const hasGenerated = useOnboarding((s) => s.hasGenerated)

    const needsSource = requires.includes('source') && !source
    const needsUser = requires.includes('user') && !user
    const needsGenerated = requires.includes('generated') && !hasGenerated

    useEffect(() => {
        if (!hydrated) return
        if (needsSource) router.replace('/')
        else if (needsUser) router.replace('/get-started/sign-in')
        else if (needsGenerated) router.replace('/get-started/confirm')
    }, [hydrated, needsSource, needsUser, needsGenerated, router])

    return hydrated && !needsSource && !needsUser && !needsGenerated
}
