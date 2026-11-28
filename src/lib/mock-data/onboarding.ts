import type { AccountDetail, AccountsSectionData, BuyingSignalsData } from '@/types/account-detail'
import type { GenerationStage, OnboardingSource } from '@/lib/onboarding/types'
import { getAccountDetail } from './account-detail'

/**
 * Scripted onboarding output. Nothing here is generated — the preview is a fixed
 * sample sized to the free tier (2 accounts, 2 buying signals), with the remaining
 * sections listed but locked.
 */

/** Generic words that are never a company name on their own. */
const FILENAME_NOISE = /\b(deck|pitch|final|draft|copy|v\d+|version|20\d\d|q[1-4]|presentation|slides|overview|intro|updated?|new|master)\b/gi

/** Hosts whose first label is a service, not the company. */
const HOST_NOISE = new Set(['www', 'shop', 'store', 'app', 'go', 'get', 'my', 'web', 'home', 'about', 'info', 'blog', 'docs', 'portal'])

function titleCase(value: string): string {
    return value
        .split(/[\s_-]+/)
        .filter(Boolean)
        .map((w) => (w.length <= 3 && w === w.toUpperCase() ? w : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(' ')
}

/**
 * Best-effort display name from whatever the user handed us. Falls back through
 * progressively weaker signals rather than giving up — a report titled
 * "Your company" is worse than an imperfect guess.
 */
export function companyNameFrom(source: OnboardingSource | null): string {
    if (!source) return 'Your company'

    if (source.kind === 'website') {
        const labels = (source.displayHost || source.host).split('.').filter(Boolean)
        // Drop a leading service label, then any trailing public-suffix parts.
        const meaningful = labels.length > 1 && HOST_NOISE.has(labels[0]) ? labels.slice(1) : labels
        const name = meaningful[0] ?? source.host
        return titleCase(name.replace(/-/g, ' ')) || 'Your company'
    }

    const base = source.filename.replace(/\.[^.]+$/, '')
    const stripped = base.replace(FILENAME_NOISE, ' ').replace(/[_-]+/g, ' ').trim()

    // If stripping removed everything, the filename was all generic words —
    // fall back to the raw name rather than losing the company entirely.
    const candidate = stripped || base.replace(/[_-]+/g, ' ').trim()
    const titled = titleCase(candidate)

    return titled || 'Your company'
}

export function buildSummary(source: OnboardingSource | null): string[] {
    const name = companyNameFrom(source)

    // Provenance ("we read x.com") is deliberately not here — the source chip and
    // the report header already say where this came from, and it isn't something
    // the user should have to edit out of their own product summary.
    return [
        `${name} sells a B2B platform that replaces a slow, manual internal process with something measurable — the pitch leans on time-to-value and compliance rather than headcount savings.`,
        'The buyer looks like an operations or technology lead with budget authority but limited vendor-evaluation time, which favours a short proof-of-value before procurement gets involved.',
    ]
}

export const GENERATION_STAGES: GenerationStage[] = [
    { key: 'read', label: 'Reading your material', duration: 1600 },
    { key: 'position', label: 'Extracting product positioning', duration: 2000 },
    { key: 'market', label: 'Mapping the addressable market', duration: 2400 },
    { key: 'icp', label: 'Building your ICP and personas', duration: 2200 },
    { key: 'accounts', label: 'Scoring target accounts', duration: 2600 },
    { key: 'signals', label: 'Detecting buying signals', duration: 2000 },
    { key: 'assemble', label: 'Assembling your GTM report', duration: 1400 },
]

export const TOTAL_GENERATION_MS = GENERATION_STAGES.reduce((sum, s) => sum + s.duration, 0)

/** Scripted stages for an in-place regeneration of an existing report. */
export const REGENERATION_STAGES: GenerationStage[] = [
    { key: 'read', label: 'Reading your comments', duration: 900 },
    { key: 'blocks', label: 'Updating the blocks you commented on', duration: 1300 },
    { key: 'rescore', label: 'Re-scoring accounts and signals', duration: 1100 },
    { key: 'assemble', label: 'Assembling the new version', duration: 700 },
]

export const TOTAL_REGENERATION_MS = REGENERATION_STAGES.reduce((sum, s) => sum + s.duration, 0)

/** Human labels for the locked report sections, listed on the paywall. */
export const LOCKED_SECTION_LABELS = [
    'Product & competitive',
    'Geography',
    'Segment',
    'Industry targets',
    'ICP & personas',
    'Outreach cadences',
    'Next steps',
]

export const PREVIEW_SIGNALS: BuyingSignalsData = {
    oneLiner:
        'Eleven signals tracked across your target markets. The two strongest are below — both weighted "Direct", meaning they point at budget and timing rather than general interest.',
    signals: [
        {
            id: 'S1',
            signal: 'DORA compliance deadline forcing operational-resilience tooling reviews at CEE financial institutions',
            type: 'Regulatory / dated',
            whyPredicts:
                'The Digital Operational Resilience Act puts a hard date on third-party risk and incident-reporting capability. A dated regulatory obligation converts a "someday" project into a funded one with an owner, which is the moment a new vendor can enter.',
            whereResearched:
                'ESMA and EBA guidance, national regulator circulars (PFSA, CNB, MNB), bank annual reports, compliance-role job postings',
            strength: 'Direct',
        },
        {
            id: 'S2',
            signal: 'Newly appointed CIO, CTO, or Head of Digital within the last two quarters',
            type: 'Leadership change',
            whyPredicts:
                'New technology leaders rebuild their stack in the first 6–9 months, when they have political capital and an explicit mandate to change things. Incumbent loyalty is at its weakest and the evaluation bar is lowest.',
            whereResearched:
                'LinkedIn appointment announcements, company press releases, trade press, regulatory filings for board-level changes',
            strength: 'Direct',
        },
    ],
}

export const PREVIEW_ACCOUNTS: AccountsSectionData = {
    oneLiner:
        'Eleven accounts researched and scored. The two that earn Tier 1 are below — each combines active regulatory pressure with a dated internal deadline.',
    atGlanceText: '11 target accounts researched · 2 meet hunt-now criteria · 9 warm.',
    stats: { researched: 11, tier1: 2, tier2: 9, meanFit: '6.8/10' },
    methodology:
        'Eleven mid-market companies scored on six weighted criteria: regulatory pressure (25), buying-window timing (20), technology maturity (20), budget capacity (15), geographic fit (10), and competitive exposure (10). Tier 1 requires a composite of 80 or above, which in practice means a dated compliance obligation plus an identifiable internal owner. Composite is capped at 79 where the deadline exists but no owner has been named.',
    accounts: [
        {
            name: 'Komerční Banka',
            initials: 'KB',
            tier: 1,
            tierLabel: 'Tier 1',
            type: 'Financial services / retail and corporate banking',
            compositeFit: 86,
            buyingSignals: 82,
            contextParagraph:
                '(a) DORA obligations land squarely on their third-party risk process, which is still partly manual; (b) a Head of Operational Resilience was appointed in Q1 2026, giving the project a named owner with budget; (c) their existing GRC tooling covers reporting but not continuous vendor monitoring — the exact gap this product fills.',
            properties: [
                { label: 'HQ', value: 'Prague, Czech Republic' },
                { label: 'Employees', value: '~7,800 (Société Générale group)' },
                { label: 'Revenue band', value: 'EUR 1.4bn net banking income, FY2025', sources: [1] },
                {
                    label: 'Key datapoint',
                    value:
                        'Operational resilience programme announced in the FY2025 annual report with a named executive sponsor and a 2026–2027 delivery window [2].',
                },
                {
                    label: 'Hiring signals',
                    value: 'Four open roles in operational risk and vendor management across Prague and Brno, posted in the last 90 days [1]',
                },
                {
                    label: 'Incumbent risk',
                    value: 'Moderate — an enterprise GRC suite is in place for reporting, but continuous third-party monitoring is handled in spreadsheets.',
                },
            ],
            scoringCriteria: [
                { criterion: 'Regulatory pressure', score: '24/25', weight: 25, evidence: 'DORA in scope; national regulator has issued supervisory expectations with dates' },
                { criterion: 'Buying window', score: '18/20', weight: 20, evidence: '2026–2027 delivery window stated publicly; budget cycle opens Q3' },
                { criterion: 'Technology maturity', score: '16/20', weight: 20, evidence: 'Cloud migration largely complete; integration effort is low' },
                { criterion: 'Budget capacity', score: '14/15', weight: 15, evidence: 'Group-backed; resilience spend ring-fenced from general IT budget' },
                { criterion: 'Geographic fit', score: '9/10', weight: 10, evidence: 'Prague HQ, in-region decision-making authority' },
                { criterion: 'Competitive exposure', score: '5/10', weight: 10, evidence: 'Incumbent GRC vendor present but scoped to reporting only' },
            ],
        },
        {
            name: 'Medicover',
            initials: 'M',
            tier: 1,
            tierLabel: 'Tier 1',
            type: 'Healthcare / integrated clinics and diagnostics',
            compositeFit: 81,
            buyingSignals: 76,
            contextParagraph:
                '(a) Rapid clinic-network expansion across Poland and Romania has outpaced their internal process tooling; (b) NIS2 brings healthcare operators into scope with national transposition deadlines already passed in Poland; (c) a new Group CIO started in Q4 2025 and has publicly described consolidating fragmented country-level systems.',
            properties: [
                { label: 'HQ', value: 'Warsaw, Poland (listed, Nasdaq Stockholm)' },
                { label: 'Employees', value: '~44,000 across 15 countries' },
                { label: 'Revenue band', value: 'EUR 2.1bn revenue FY2025, up 14% year on year', sources: [3] },
                {
                    label: 'Key datapoint',
                    value:
                        'Group CIO appointed Q4 2025 with a stated mandate to consolidate country-level systems onto shared platforms [4].',
                },
                {
                    label: 'Hiring signals',
                    value: 'Active recruitment for enterprise architecture and information security roles in Warsaw; six postings in Q2 2026',
                },
                {
                    label: 'Incumbent risk',
                    value: 'Low — tooling is fragmented by country, so there is no single incumbent to displace.',
                },
            ],
            scoringCriteria: [
                { criterion: 'Regulatory pressure', score: '20/25', weight: 25, evidence: 'NIS2 in scope as an essential entity; Polish transposition deadline passed' },
                { criterion: 'Buying window', score: '17/20', weight: 20, evidence: 'New CIO inside the 9-month replatforming window' },
                { criterion: 'Technology maturity', score: '14/20', weight: 20, evidence: 'Fragmented country stacks raise integration effort' },
                { criterion: 'Budget capacity', score: '13/15', weight: 15, evidence: 'Listed, growing 14% annually, active M&A integration budget' },
                { criterion: 'Geographic fit', score: '10/10', weight: 10, evidence: 'Warsaw HQ with regional decision rights across CEE' },
                { criterion: 'Competitive exposure', score: '7/10', weight: 10, evidence: 'No consolidated incumbent; country-level point tools only' },
            ],
        },
    ],
}

/** Section keys readable in the free preview. Everything else sits behind the paywall. */
export const FREE_SECTION_KEYS = ['summary', 'signals', 'accounts']

/**
 * The preview report: the existing report structure with the free sections swapped
 * for the user's own summary and the two-account / two-signal sample. Locked sections
 * keep their original content — it renders blurred behind the paywall, so it reads as
 * "there is a real report here" without disclosing it.
 */
export function buildPreviewReport(
    source: OnboardingSource | null,
    unlocked = false,
    /** The user's edited summary, if they changed what we read. */
    summaryOverride?: string,
    /** Report version — bumped by each regeneration. */
    version = 1
): AccountDetail | null {
    const base = getAccountDetail('a1')
    if (!base) return null

    const name = companyNameFrom(source)
    const summary = summaryOverride?.trim()
        ? summaryOverride.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
        : buildSummary(source)

    return {
        ...base,
        meta: {
            ...base.meta,
            companyName: name,
            initials: name.slice(0, 2).toUpperCase(),
            version,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        },
        // The free sections are renumbered 0/1/2 so the preview reads in order.
        // Locked sections keep their original numbers — they are restored to the
        // default ordering once the report is unlocked.
        sections: base.sections.map((section) => {
            const freeIndex = FREE_SECTION_KEYS.indexOf(section.key)
            if (unlocked || freeIndex === -1) return section
            return { ...section, number: String(freeIndex), status: 'carry' as const }
        }),
        headline: `${name} — go-to-market`,
        executiveSummary: summary,
        buyingSignalsData: PREVIEW_SIGNALS,
        accountsSectionData: PREVIEW_ACCOUNTS,
    }
}

export const LOCKED_SECTION_KEYS_FOR = (report: AccountDetail | null): string[] =>
    report ? report.sections.filter((s) => !FREE_SECTION_KEYS.includes(s.key)).map((s) => s.key) : []

/**
 * Starting positioning copy, so the setup page opens with something to react to
 * rather than three empty boxes ("We've got you started").
 */
export function suggestedPositioning(source: OnboardingSource | null): {
    problem: string
    solution: string
    signals: string
} {
    const name = companyNameFrom(source)
    return {
        problem:
            'Critical data sits in disconnected systems, so reporting is manual, slow and often wrong by the time anyone reads it.',
        solution: `${name} consolidates those sources into one place with validated data quality, so teams get reporting they can act on without a migration project.`,
        signals:
            'Recent leadership change in technology or operations; a dated compliance obligation; hiring for data or analytics roles; public commitment to a cloud migration.',
    }
}
