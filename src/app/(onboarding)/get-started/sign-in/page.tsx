import type { Metadata } from 'next'
import { SignInContent } from './sign-in-content'

export const metadata: Metadata = {
    title: 'Sign in — Birdiva',
    robots: { index: false, follow: false },
}

export default function SignInPage() {
    return <SignInContent />
}
