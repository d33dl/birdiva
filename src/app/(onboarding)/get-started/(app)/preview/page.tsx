import type { Metadata } from 'next'
import { PreviewContent } from './preview-content'

export const metadata: Metadata = {
    title: 'Your GTM preview — Birdiva',
    robots: { index: false, follow: false },
}

export default function PreviewPage() {
    return <PreviewContent />
}
