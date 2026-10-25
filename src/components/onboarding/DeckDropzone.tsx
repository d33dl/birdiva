'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Attachment } from '@/components/ui/Attachment'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FileButton } from '@/components/ui/FileButton'
import { Icon } from '@/components/ui/Icon'
import { Note } from '@/components/ui/Note'
import { Input } from '@/components/ui/Input'
import { track } from '@/lib/analytics'
import { useOnboarding } from '@/lib/onboarding/store'
import {
    ACCEPTED_DECK_ACCEPT_ATTR,
    formatBytes,
    validateDeck,
    validateWebsite,
} from '@/lib/onboarding/validate'
import type { DeckSource, WebsiteSource } from '@/lib/onboarding/types'

/** Ask the server whether the site answers. Never blocks submission. */
async function checkReachable(url: string): Promise<boolean> {
    try {
        const response = await fetch('/api/verify-site', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ url }),
        })
        if (!response.ok) return true
        const data = await response.json()
        return data.reachable !== false
    } catch {
        // If the check itself fails, don't stand in the user's way.
        return true
    }
}

/**
 * Step 1 of the onboarding flow, rendered in the landing hero.
 *
 * The website link is the primary input; a deck is optional and sharpens the
 * result. When both are given the site is the source and the deck rides along
 * as supporting material.
 */
export function DeckDropzone() {
    const router = useRouter()
    const setSource = useOnboarding((s) => s.setSource)
    const addSupportingDeck = useOnboarding((s) => s.addSupportingDeck)

    const [deck, setDeck] = useState<DeckSource | null>(null)
    const [url, setUrl] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [notice, setNotice] = useState<string | null>(null)
    const [unreachable, setUnreachable] = useState<WebsiteSource | null>(null)
    const [checking, setChecking] = useState(false)

    function attach(files: File[]) {
        const [first, ...rest] = files
        if (!first) return

        const result = validateDeck(first)
        if (!result.ok) {
            setError(result.error)
            setDeck(null)
            return
        }
        setError(null)
        setNotice(
            rest.length > 0
                ? `Attached ${first.name}. You can add the other ${rest.length === 1 ? 'file' : `${rest.length} files`} in your settings later.`
                : null
        )
        setDeck(result.value)
    }

    function commit(source: DeckSource | WebsiteSource, supporting: DeckSource | null) {
        // setSource starts a clean run, so any supporting deck is added after it.
        setSource(source)
        if (supporting) addSupportingDeck(supporting)
        track('source_submitted', { kind: source.kind, withDeck: Boolean(supporting) })
        router.push('/get-started/sign-in')
    }

    async function onSubmit(event: FormEvent) {
        event.preventDefault()

        // A deck on its own is enough to start.
        if (!url.trim() && deck) {
            commit(deck, null)
            return
        }

        const result = validateWebsite(url)
        if (!result.ok) {
            setError(result.error)
            setUnreachable(null)
            return
        }
        setError(null)

        // Second submit on a site we already flagged means "use it anyway".
        if (unreachable && unreachable.url === result.value.url) {
            commit(result.value, deck)
            return
        }

        setChecking(true)
        const reachable = await checkReachable(result.value.url)
        setChecking(false)

        if (!reachable) {
            setUnreachable(result.value)
            return
        }
        commit(result.value, deck)
    }

    const canSubmit = Boolean(deck) || url.trim().length > 0
    const flagged = Boolean(unreachable && unreachable.url === normalisedUrl(url))

    return (
        <Card as="form" padding="lg" gap={12} className="onboarding-dropzone-card" onSubmit={onSubmit}>
            <p className="onboarding-dropzone-lead">
                Paste your website link and get your own GTM in seconds.
            </p>

            <Input
                inputSize="lg"
                type="text"
                inputMode="url"
                placeholder="yourcompany.com"
                value={url}
                state={error && !deck ? 'error' : 'default'}
                onChange={(e) => {
                    setUrl(e.target.value)
                    if (error) setError(null)
                    if (unreachable) setUnreachable(null)
                }}
                aria-label="Your website link"
                leadingIcon={<Icon name="link" size={20} />}
                trailingIcon={
                    <FileButton
                        accept={ACCEPTED_DECK_ACCEPT_ATTR}
                        multiple
                        active={Boolean(deck)}
                        label="Attach your pitch deck"
                        onFiles={attach}
                    />
                }
            />

            <Note tone="info" icon="attach_file">
                Attach your pitch deck for a sharper read — it tells us what your site doesn&apos;t.
            </Note>

            {deck && (
                <div className="onboarding-dropzone-file">
                    <Attachment
                        filename={`${deck.filename} · ${formatBytes(deck.size)}`}
                        onRemove={() => {
                            setDeck(null)
                            setNotice(null)
                        }}
                    />
                </div>
            )}

            {error && (
                <Note tone="error" live>
                    {error}
                </Note>
            )}

            {flagged && !error && (
                <Note tone="warning" live>
                    We couldn&apos;t reach <strong>{unreachable?.displayHost}</strong>. Check the
                    spelling, or press the button again to use it anyway.
                </Note>
            )}

            {notice && <Note tone="info">{notice}</Note>}

            <Button type="submit" variant="primary" disabled={!canSubmit} loading={checking}>
                {checking ? 'Checking…' : flagged ? 'Use it anyway →' : 'Build my GTM →'}
            </Button>

            <p className="onboarding-dropzone-foot">Free preview. No credit card.</p>
        </Card>
    )
}

/** The normalised URL for the current input, or null when it isn't valid yet. */
function normalisedUrl(value: string): string | null {
    const result = validateWebsite(value)
    return result.ok ? result.value.url : null
}
