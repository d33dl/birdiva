'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FlowShell } from '@/components/onboarding/FlowShell'
import { SourceChip } from '@/components/onboarding/SourceChip'
import { Button } from '@/components/ui/Button'
import { ClientMarquee } from '@/components/ui/ClientMarquee'
import { GoogleButton } from '@/components/ui/GoogleButton'
import { Note } from '@/components/ui/Note'
import { track } from '@/lib/analytics'
import { useOnboarding } from '@/lib/onboarding/store'
import { useFlowGuard } from '@/lib/onboarding/useFlowGuard'

/** Stand-in identity for the prototype — no real OAuth round trip. */
const MOCK_USER = {
    name: 'Alex Novak',
    email: 'alex@yourcompany.com',
    initials: 'AN',
}

/** Step 2: create the account the GTM will be saved to. */
export function SignInContent() {
    const ready = useFlowGuard(['source'])
    const router = useRouter()
    const signIn = useOnboarding((s) => s.signIn)
    const [pending, setPending] = useState(false)

    if (!ready) return null

    function handleGoogle() {
        setPending(true)
        // Prototype: stands in for the OAuth redirect so the flow stays walkable.
        signIn(MOCK_USER)
        track('signed_in')
        router.push('/get-started/confirm')
    }

    return (
        <FlowShell
            current="sign-in"
            title="Create your account"
            subtitle="We'll save your GTM to it so you can come back to it."
            railFooter={
                <>
                    <SourceChip />
                    <p className="flow-rail-note">
                        <strong>What happens next</strong>
                        You confirm who to target, then we build the report — usually under a minute.
                    </p>
                </>
            }
            footer={
                <div className="flow-trust">
                    <p className="flow-label flow-label--centred">Trusted by</p>
                    <ClientMarquee size="sm" duration={36} fade />
                </div>
            }
        >
            <div className="flow-section">
                <GoogleButton onClick={handleGoogle} disabled={pending}>
                    {pending ? 'Signing you in…' : 'Continue with Google'}
                </GoogleButton>

                <p className="onboarding-signin-alt">
                    Already have an account?{' '}
                    <Button variant="ghost" size="sm" onClick={handleGoogle} disabled={pending}>
                        Log in
                    </Button>
                </p>

                <Note tone="muted" icon="lock">
                    Your deck stays private. By continuing you agree to our{' '}
                    <Link href="/terms" className="onboarding-inline-link">
                        Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="onboarding-inline-link">
                        Privacy Policy
                    </Link>
                    .
                </Note>
            </div>
        </FlowShell>
    )
}
