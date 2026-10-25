'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

/** Recovery screen for any unhandled error inside the onboarding flow. */
export default function OnboardingError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    const router = useRouter()

    useEffect(() => {
         
        console.error('[onboarding]', error)
    }, [error])

    return (
        <div className="flow-error">
            <span className="flow-error-icon">
                <Icon name="error" size={28} />
            </span>
            <h1 className="flow-error-title">Something went wrong</h1>
            <p className="flow-error-copy">
                We hit an error building this step. Your answers are saved — trying again usually works.
            </p>
            {error.digest && <p className="flow-error-digest">Reference: {error.digest}</p>}
            <div className="flow-error-actions">
                <Button variant="primary" onClick={reset}>
                    Try again
                </Button>
                <Button variant="secondary" onClick={() => router.push('/')}>
                    Start over
                </Button>
            </div>
        </div>
    )
}
