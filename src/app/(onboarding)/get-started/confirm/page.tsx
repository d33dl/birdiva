import type { Metadata } from 'next'
import { ConfirmContent } from './confirm-content'

export const metadata: Metadata = {
    title: 'Confirm your targeting — Birdiva',
    robots: { index: false, follow: false },
}

export default function ConfirmPage() {
    return <ConfirmContent />
}
