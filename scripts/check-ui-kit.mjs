#!/usr/bin/env node
/**
 * UI kit guardrail.
 *
 * 1. Every component exported from src/components/ui/ must have a Storybook story.
 *    If it is not in Storybook, it is not part of the kit, and feature code may not rely on it.
 * 2. Feature code must not hand-roll interactive controls that the kit already provides.
 *    Raw <button>, <input>, <textarea> and <select> belong in src/components/ui/ only.
 *
 * Run: npm run check:ui-kit
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, basename, extname } from 'node:path'

const ROOT = process.cwd()
const UI_DIR = join(ROOT, 'src/components/ui')
const STORIES_DIR = join(ROOT, 'src/stories')

/** Feature directories held to the "compose from the kit" rule. */
const FEATURE_DIRS = [
    'src/components/onboarding',
    'src/app/(onboarding)',
]

/**
 * Pre-existing violations, grandfathered so the check is green today.
 * Do not add to this list — fix the file instead.
 */
const LEGACY_ALLOW = new Set([])

const RAW_CONTROLS = [
    { tag: 'button', use: '<Button> or <GoogleButton>' },
    { tag: 'input', use: '<Input>, <Checkbox>, <Radio> or <Dropzone>' },
    { tag: 'textarea', use: '<Textarea>' },
    { tag: 'select', use: '<Select>' },
]

function walk(dir) {
    const out = []
    let entries
    try {
        entries = readdirSync(dir)
    } catch {
        return out
    }
    for (const entry of entries) {
        const full = join(dir, entry)
        if (statSync(full).isDirectory()) out.push(...walk(full))
        else if (['.tsx', '.ts'].includes(extname(full))) out.push(full)
    }
    return out
}

const errors = []

// ── 1. Story coverage ────────────────────────────────────────────────────────
const storyText = walk(STORIES_DIR)
    .map((f) => readFileSync(f, 'utf8'))
    .join('\n')

for (const file of walk(UI_DIR)) {
    const name = basename(file, extname(file))
    // Barrel/primitive modules without a default visual component.
    if (['index'].includes(name)) continue

    const exported = [...readFileSync(file, 'utf8').matchAll(/^export function (\w+)/gm)].map(
        (m) => m[1]
    )
    if (exported.length === 0) continue

    const covered = exported.some((sym) =>
        new RegExp(`\\b${sym}\\b`).test(storyText)
    )
    if (!covered) {
        errors.push(
            `${relative(ROOT, file)}: no Storybook story. Every kit component needs one — add src/stories/${name}.stories.tsx`
        )
    }
}

// ── 2. No hand-rolled controls in feature code ───────────────────────────────
for (const dir of FEATURE_DIRS) {
    for (const file of walk(join(ROOT, dir))) {
        const rel = relative(ROOT, file)
        if (LEGACY_ALLOW.has(rel)) continue

        const source = readFileSync(file, 'utf8')
        for (const { tag, use } of RAW_CONTROLS) {
            const match = source.match(new RegExp(`<${tag}[\\s>]`))
            if (match) {
                const line = source.slice(0, match.index).split('\n').length
                errors.push(`${rel}:${line}: raw <${tag}> in feature code — use ${use} from the UI kit`)
            }
        }
    }
}

if (errors.length) {
    console.error('UI kit guardrail failed:\n')
    for (const e of errors) console.error('  ✖ ' + e)
    console.error(`\n${errors.length} problem(s). See AGENTS.md › UI kit rules.`)
    process.exit(1)
}

console.log('UI kit guardrail passed — every kit component has a story, no hand-rolled controls in feature code.')
