import type { Metadata } from 'next'
import { TargetSettingsContent } from './target-settings-content'

export const metadata: Metadata = {
    title: 'Target settings — Birdiva',
    robots: { index: false, follow: false },
}

export default function TargetSettingsPage() {
    return <TargetSettingsContent />
}
