import type { Metadata } from 'next'
import { GeneratingContent } from './generating-content'

export const metadata: Metadata = {
    title: 'Generating your GTM — Birdiva',
    robots: { index: false, follow: false },
}

export default function GeneratingPage() {
    return <GeneratingContent />
}
