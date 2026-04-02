import { NextResponse } from 'next/server'
import { figmaClient } from '@/lib/figma-mcp/client'
import { prisma } from '@/lib/prisma/client'

/**
 * POST /api/figma/sync
 *
 * Pulls all design variables from the currently open Figma file
 * and upserts them into the DesignToken table.
 *
 * Returns a summary of tokens synced.
 */
export async function POST() {
    try {
        const variables = await figmaClient.getVariables()
        const entries = Object.entries(variables)

        const upserts = entries.map(([key, value]) =>
            prisma.designToken.upsert({
                where: { key },
                create: {
                    key,
                    value,
                    type: inferType(key, value),
                    collection: inferCollection(key),
                },
                update: {
                    value,
                    type: inferType(key, value),
                    collection: inferCollection(key),
                    syncedAt: new Date(),
                },
            })
        )

        await prisma.$transaction(upserts)

        return NextResponse.json({
            ok: true,
            synced: entries.length,
            tokens: Object.fromEntries(entries),
        })
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        return NextResponse.json({ ok: false, error: message }, { status: 500 })
    }
}

/**
 * GET /api/figma/sync
 *
 * Returns all design tokens currently stored in the DB.
 */
export async function GET() {
    try {
        const tokens = await prisma.designToken.findMany({
            orderBy: [{ collection: 'asc' }, { key: 'asc' }],
        })
        return NextResponse.json({ ok: true, tokens })
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        return NextResponse.json({ ok: false, error: message }, { status: 500 })
    }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function inferType(key: string, value: string): string {
    if (value.startsWith('Font(')) return 'typography'
    if (value.startsWith('Effect(')) return 'shadow'
    if (key.startsWith('spacing/')) return 'spacing'
    if (value.startsWith('#') || value.match(/^rgba?\(/)) return 'color'
    return 'unknown'
}

function inferCollection(key: string): string {
    // "ui-colors/icon/warning" → "ui-colors"
    // "spacing/m" → "spacing"
    return key.split('/')[0]
}
