import type { DeckSource, WebsiteSource } from './types'

/** Deck formats we accept on the landing drop zone. */
export const ACCEPTED_DECK_EXTENSIONS = ['.pdf', '.ppt', '.pptx', '.key'] as const
export const ACCEPTED_DECK_ACCEPT_ATTR =
    '.pdf,.ppt,.pptx,.key,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation'

export const MAX_DECK_BYTES = 25 * 1024 * 1024 // 25 MB

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: string }

export function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function validateDeck(file: File): ValidationResult<DeckSource> {
    const name = file.name
    const dot = name.lastIndexOf('.')
    const ext = dot === -1 ? '' : name.slice(dot).toLowerCase()

    if (!ACCEPTED_DECK_EXTENSIONS.includes(ext as (typeof ACCEPTED_DECK_EXTENSIONS)[number])) {
        return { ok: false, error: `${ext || 'That file type'} isn't supported — upload a PDF, PPT, PPTX, or Keynote file.` }
    }
    if (file.size === 0) {
        return { ok: false, error: 'That file is empty.' }
    }
    if (file.size > MAX_DECK_BYTES) {
        return { ok: false, error: `That file is ${formatBytes(file.size)}. The limit is ${formatBytes(MAX_DECK_BYTES)}.` }
    }

    return { ok: true, value: { kind: 'deck', filename: name, size: file.size } }
}

// Deliberately permissive: people type "acme.com", "www.acme.com/about", or paste a
// full URL with tracking params. We normalise rather than reject, and only refuse
// input that cannot plausibly be a public website.
const HOSTNAME = /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))+$/i
const TRAILING_TLD = /\.[a-z]{2,24}$/i

export function validateWebsite(raw: string): ValidationResult<WebsiteSource> {
    const trimmed = raw.trim().replace(/^@+/, '')
    if (!trimmed) return { ok: false, error: 'Paste a website link to continue.' }
    if (/\s/.test(trimmed)) return { ok: false, error: "That doesn't look like a link — remove the spaces." }

    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`

    let parsed: URL
    try {
        parsed = new URL(withScheme)
    } catch {
        return { ok: false, error: "That doesn't look like a valid website link." }
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return { ok: false, error: 'Only http and https links are supported.' }
    }

    const host = parsed.hostname.toLowerCase()
    if (!HOSTNAME.test(host) || !TRAILING_TLD.test(host)) {
        return { ok: false, error: "That doesn't look like a valid domain — try something like acme.com." }
    }
    if (host === 'localhost' || host.endsWith('.local')) {
        return { ok: false, error: 'We need a public website we can reach.' }
    }

    // Reject schemes that smuggle through the https:// prefix we add, e.g.
    // "mailto:a@b.com" parsing as userinfo + host.
    if (parsed.username || parsed.password) {
        return { ok: false, error: "That doesn't look like a website link — drop anything before the domain." }
    }

    parsed.protocol = 'https:'
    parsed.hash = ''

    // Preserve the Unicode spelling the user typed; `hostname` is punycode.
    const typedHost =
        trimmed
            .replace(/^https?:\/\//i, '')
            .split(/[/?#]/)[0]
            .replace(/^www\./i, '')
            .toLowerCase() || host

    return {
        ok: true,
        value: {
            kind: 'website',
            url: parsed.toString().replace(/\/$/, ''),
            host: host.replace(/^www\./, ''),
            displayHost: typedHost,
        },
    }
}
