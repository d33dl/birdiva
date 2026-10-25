import { lookup } from 'node:dns/promises'
import { NextResponse } from 'next/server'

/**
 * Best-effort reachability check for a submitted website, so a typo'd domain is
 * caught before we build a report about a company that doesn't exist.
 *
 * Fetching a user-supplied URL server-side is an SSRF vector, so this route:
 *   - accepts https only,
 *   - resolves the host first and refuses private, loopback and link-local IPs,
 *   - never follows redirects and never returns the response body,
 *   - times out quickly.
 */

const TIMEOUT_MS = 5000

const HOSTNAME = /^(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))+$/i

function isPrivateAddress(address: string, family: number): boolean {
    if (family === 6) {
        const v6 = address.toLowerCase()
        if (v6 === '::1' || v6 === '::') return true
        if (v6.startsWith('fe80') || v6.startsWith('fc') || v6.startsWith('fd')) return true
        // IPv4-mapped, e.g. ::ffff:127.0.0.1
        const mapped = v6.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/)
        return mapped ? isPrivateAddress(mapped[1], 4) : false
    }

    const [a, b] = address.split('.').map(Number)
    if (a === 10 || a === 127 || a === 0) return true
    if (a === 172 && b >= 16 && b <= 31) return true
    if (a === 192 && b === 168) return true
    if (a === 169 && b === 254) return true // link-local / cloud metadata
    if (a === 100 && b >= 64 && b <= 127) return true // carrier-grade NAT
    return false
}

export async function POST(request: Request) {
    let url: string
    try {
        const body = await request.json()
        url = typeof body?.url === 'string' ? body.url : ''
    } catch {
        return NextResponse.json({ error: 'Invalid body' }, { status: 400 })
    }

    let parsed: URL
    try {
        parsed = new URL(url)
    } catch {
        return NextResponse.json({ error: 'Invalid url' }, { status: 400 })
    }

    if (parsed.protocol !== 'https:' || !HOSTNAME.test(parsed.hostname)) {
        return NextResponse.json({ error: 'Unsupported url' }, { status: 400 })
    }

    try {
        const { address, family } = await lookup(parsed.hostname)
        if (isPrivateAddress(address, family)) {
            return NextResponse.json({ reachable: false, reason: 'blocked' })
        }
    } catch {
        // No DNS record at all — almost always a typo.
        return NextResponse.json({ reachable: false, reason: 'dns' })
    }

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

    try {
        const response = await fetch(`https://${parsed.hostname}/`, {
            method: 'HEAD',
            redirect: 'manual',
            signal: controller.signal,
            headers: { 'user-agent': 'BirdivaBot/1.0 (+https://birdiva.com)' },
        })
        // Anything that answers — including a redirect or a 403 — is a live host.
        return NextResponse.json({ reachable: response.status > 0 })
    } catch {
        // DNS resolved but nothing answered; treat as a soft warning, not a block.
        return NextResponse.json({ reachable: false, reason: 'unreachable' })
    } finally {
        clearTimeout(timer)
    }
}
