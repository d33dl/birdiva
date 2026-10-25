import type { DeckSource } from './types'

/**
 * Structured targeting. This is the input the GTM is generated from — the
 * onboarding brief seeds it, and the Target settings page is where it lives
 * afterwards.
 */

export interface RegionDef {
    id: string
    label: string
    /** ISO-3166-1 alpha-2 codes the region expands to, for country roll-up. */
    countries: string[]
}

/**
 * Broad target locations. Country-level precision is layered on top via
 * `countries`, so a user can pick "Europe" and then add, say, Australia.
 */
export const REGIONS: RegionDef[] = [
    { id: 'europe', label: 'Europe', countries: ['gb', 'ie', 'fr', 'de', 'at', 'ch', 'nl', 'be', 'lu', 'se', 'fi', 'dk', 'no', 'it', 'es', 'pt', 'pl', 'cz', 'ro', 'bg'] },
    { id: 'north-america', label: 'North America', countries: ['us', 'ca', 'mx'] },
    { id: 'south-america', label: 'South America', countries: ['br'] },
    { id: 'east-asia', label: 'East Asia', countries: ['jp', 'cn', 'kr'] },
    { id: 'south-asia', label: 'South Asia', countries: ['in', 'sg'] },
    { id: 'central-asia', label: 'Central Asia', countries: [] },
    { id: 'middle-east', label: 'Middle East', countries: [] },
    { id: 'africa', label: 'Africa', countries: [] },
]

export interface SizeBandDef {
    id: string
    label: string
}

/**
 * Employee-count bands. These mirror LinkedIn Sales Navigator exactly, so a
 * selection maps 1:1 onto a Navigator search — and unlike the mockup's set they
 * are contiguous, with no gap between 500 and 1,000.
 */
export const SIZE_BANDS: SizeBandDef[] = [
    { id: '1-10', label: '1-10' },
    { id: '11-50', label: '11-50' },
    { id: '51-200', label: '51-200' },
    { id: '201-500', label: '201-500' },
    { id: '501-1000', label: '501-1,000' },
    { id: '1001-5000', label: '1,001-5,000' },
    { id: '5001-10000', label: '5,001-10,000' },
    { id: '10001+', label: '10,001+' },
]

/**
 * Buying-committee functions, following the LinkedIn function taxonomy so these
 * also map onto Navigator filters.
 */
export const DEPARTMENTS: string[] = [
    'Accounting',
    'Administrative',
    'Arts and Design',
    'Business Development',
    'Community and Social Services',
    'Consulting',
    'Customer Success and Support',
    'Education',
    'Engineering',
    'Entrepreneurship',
    'Finance',
    'Healthcare Services',
    'Human Resources',
    'Information Technology',
    'Legal',
    'Marketing',
    'Media and Communication',
    'Operations',
    'Product Management',
    'Program and Project Management',
    'Purchasing',
    'Quality Assurance',
    'Real Estate',
    'Research',
    'Sales',
]

/**
 * Industry taxonomy, mirroring the LinkedIn Sales Navigator industry list so
 * selections map cleanly onto Navigator searches.
 */
export const SEGMENTS: string[] = [
    'Accounting',
    'Airlines & Aviation',
    'Apparel & Fashion',
    'Architecture & Planning',
    'Automotive',
    'Aviation & Aerospace',
    'Banking',
    'Biotechnology',
    'Broadcast Media',
    'Building Materials',
    'Business Supplies & Equipment',
    'Capital Markets',
    'Chemicals',
    'Civil Engineering',
    'Commercial Real Estate',
    'Computer & Network Security',
    'Computer Hardware',
    'Computer Networking',
    'Computer Software',
    'Construction',
    'Consumer Electronics',
    'Consumer Goods',
    'Consumer Services',
    'Defense & Space',
    'Design',
    'E-Learning',
    'Education Management',
    'Electrical & Electronic Manufacturing',
    'Environmental Services',
    'Events Services',
    'Facilities Services',
    'Financial Services',
    'Food & Beverages',
    'Food Production',
    'Furniture',
    'Glass, Ceramics & Concrete',
    'Government Administration',
    'Graphic Design',
    'Health, Wellness & Fitness',
    'Higher Education',
    'Hospital & Health Care',
    'Hospitality',
    'Human Resources',
    'Import & Export',
    'Industrial Automation',
    'Information Services',
    'Information Technology & Services',
    'Insurance',
    'International Trade & Development',
    'Internet',
    'Investment Banking',
    'Investment Management',
    'Law Practice',
    'Legal Services',
    'Leisure, Travel & Tourism',
    'Logistics & Supply Chain',
    'Luxury Goods & Jewelry',
    'Machinery',
    'Management Consulting',
    'Maritime',
    'Market Research',
    'Marketing & Advertising',
    'Mechanical or Industrial Engineering',
    'Media Production',
    'Medical Device',
    'Medical Practice',
    'Mental Health Care',
    'Mining & Metals',
    'Nanotechnology',
    'Nonprofit Organization Management',
    'Oil & Energy',
    'Online Media',
    'Outsourcing & Offshoring',
    'Package & Freight Delivery',
    'Packaging & Containers',
    'Paper & Forest Products',
    'Pharmaceuticals',
    'Plastics',
    'Primary & Secondary Education',
    'Printing',
    'Professional Training & Coaching',
    'Public Policy',
    'Public Relations & Communications',
    'Public Safety',
    'Publishing',
    'Real Estate',
    'Renewables & Environment',
    'Research',
    'Restaurants',
    'Retail',
    'Security & Investigations',
    'Semiconductors',
    'Shipbuilding',
    'Staffing & Recruiting',
    'Supermarkets',
    'Telecommunications',
    'Textiles',
    'Transportation & Trucking',
    'Utilities',
    'Venture Capital & Private Equity',
    'Veterinary',
    'Warehousing',
    'Wholesale',
    'Wireless',
    'Writing & Editing',
]

/**
 * Everyday phrasings mapped onto taxonomy entries, so a brief written in plain
 * English ("healthcare", "fintech") preselects the right industries.
 */
const SEGMENT_ALIASES: Record<string, string[]> = {
    'financial services': ['Financial Services'],
    finance: ['Financial Services'],
    fintech: ['Financial Services', 'Banking'],
    banking: ['Banking'],
    banks: ['Banking'],
    insurance: ['Insurance'],
    healthcare: ['Hospital & Health Care'],
    'health care': ['Hospital & Health Care'],
    health: ['Hospital & Health Care'],
    hospitals: ['Hospital & Health Care'],
    medtech: ['Medical Device'],
    pharma: ['Pharmaceuticals'],
    biotech: ['Biotechnology'],
    automotive: ['Automotive'],
    'automotive manufacturing': ['Automotive'],
    manufacturing: ['Mechanical or Industrial Engineering', 'Machinery'],
    industrial: ['Industrial Automation'],
    logistics: ['Logistics & Supply Chain'],
    'supply chain': ['Logistics & Supply Chain'],
    transport: ['Transportation & Trucking'],
    transportation: ['Transportation & Trucking'],
    retail: ['Retail'],
    ecommerce: ['Retail', 'Internet'],
    'e-commerce': ['Retail', 'Internet'],
    saas: ['Computer Software'],
    software: ['Computer Software'],
    it: ['Information Technology & Services'],
    tech: ['Information Technology & Services'],
    cybersecurity: ['Computer & Network Security'],
    security: ['Computer & Network Security'],
    telecom: ['Telecommunications'],
    telecommunications: ['Telecommunications'],
    energy: ['Oil & Energy'],
    utilities: ['Utilities'],
    renewables: ['Renewables & Environment'],
    'public sector': ['Government Administration'],
    government: ['Government Administration'],
    education: ['Education Management'],
    legal: ['Legal Services'],
    'real estate': ['Real Estate'],
    construction: ['Construction'],
    hospitality: ['Hospitality'],
    mining: ['Mining & Metals'],
    chemicals: ['Chemicals'],
    'professional services': ['Management Consulting'],
    consulting: ['Management Consulting'],
}

/**
 * Industries mentioned in a free-text brief. Longer phrases win over shorter
 * ones ("automotive manufacturing" should not also pull in generic manufacturing).
 */
export function segmentsFromBrief(brief: string): string[] {
    const text = brief.toLowerCase()
    const matched = new Set<string>()
    const consumed: [number, number][] = []

    const escape = (v: string) => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    // Word boundaries matter: a bare "it" must not match inside "with".
    const findWord = (needle: string) => {
        const m = new RegExp(`\\b${escape(needle)}\\b`).exec(text)
        return m ? m.index : -1
    }

    const phrases = Object.keys(SEGMENT_ALIASES).sort((a, b) => b.length - a.length)
    for (const phrase of phrases) {
        const at = findWord(phrase)
        if (at === -1) continue
        // Skip a phrase already covered by a longer match at the same position.
        if (consumed.some(([start, end]) => at >= start && at < end)) continue
        consumed.push([at, at + phrase.length])
        SEGMENT_ALIASES[phrase].forEach((seg) => matched.add(seg))
    }

    // Also honour exact taxonomy names written verbatim.
    for (const segment of SEGMENTS) {
        if (findWord(segment.toLowerCase()) !== -1) matched.add(segment)
    }

    return SEGMENTS.filter((seg) => matched.has(seg))
}

export interface TargetSettings {
    /** Industries to target. */
    industries: string[]
    /** Buying-committee functions to reach. */
    departments: string[]
    /** Employee-count bands. */
    sizeBands: string[]
    /** Broad target locations. */
    regions: string[]
    /** Specific countries layered on top of the broad locations. */
    countries: string[]
    /** What problem this solves for the person being contacted. */
    problem: string
    /** The solution offered for that problem. */
    solution: string
    /** Market signals that indicate a need. */
    signals: string
}

export const DEFAULT_TARGETING: TargetSettings = {
    industries: ['Financial Services', 'Hospital & Health Care', 'Automotive'],
    departments: ['Sales', 'Business Development', 'Operations'],
    sizeBands: ['51-200', '201-500'],
    regions: ['europe'],
    countries: [],
    problem: '',
    solution: '',
    signals: '',
}

export function regionLabel(id: string): string {
    return REGIONS.find((r) => r.id === id)?.label ?? id
}

export function sizeLabel(id: string): string {
    return SIZE_BANDS.find((b) => b.id === id)?.label ?? id
}

/** Countries covered by the selected regions, plus any added individually. */
export function effectiveCountries(targeting: TargetSettings): string[] {
    const fromRegions = targeting.regions.flatMap((id) => REGIONS.find((r) => r.id === id)?.countries ?? [])
    return [...new Set([...fromRegions, ...targeting.countries])]
}

/** One-line summary for the report header chip. */
export function summariseTargeting(t: TargetSettings): string {
    const where = [...t.regions.map(regionLabel), ...t.countries.map((c) => c.toUpperCase())]
    return [
        t.sizeBands.length ? `${t.sizeBands.map(sizeLabel).join(', ')} employees` : 'Any size',
        where.length ? where.join(', ') : 'Any location',
        t.industries.length ? `${t.industries.length} industries` : 'All industries',
    ].join(' · ')
}

/** Readable brief used in report copy. */
export function targetingToBrief(t: TargetSettings): string {
    const sizes = t.sizeBands.map(sizeLabel).join(', ')
    const where = [...t.regions.map(regionLabel), ...t.countries.map((c) => c.toUpperCase())].join(', ')
    const parts = [
        sizes ? `Companies of ${sizes} employees` : 'Companies of any size',
        where ? `in ${where}` : '',
    ]
        .filter(Boolean)
        .join(' ')

    const industries = t.industries.length ? ` Industries: ${t.industries.join(', ')}.` : ''
    const departments = t.departments.length ? ` Reaching ${t.departments.join(', ')}.` : ''
    return `${parts}.${industries}${departments}`
}

/** True when the targeting differs from what the current report was built on. */
export function targetingChanged(a: TargetSettings, b: TargetSettings | null): boolean {
    if (!b) return false
    const norm = (t: TargetSettings) =>
        JSON.stringify({
            industries: [...t.industries].sort(),
            departments: [...t.departments].sort(),
            sizeBands: [...t.sizeBands].sort(),
            regions: [...t.regions].sort(),
            countries: [...t.countries].sort(),
            problem: t.problem.trim(),
            solution: t.solution.trim(),
            signals: t.signals.trim(),
        })
    return norm(a) !== norm(b)
}

/**
 * Supporting decks added after the first run. Compared by name and size, which
 * is all we keep of a file in the prototype.
 */
export function sourceMaterialChanged(
    decks: DeckSource[],
    snapshot: DeckSource[] | null
): boolean {
    if (!snapshot) return false
    const key = (list: DeckSource[]) =>
        list
            .map((d) => `${d.filename}:${d.size}`)
            .sort()
            .join('|')
    return key(decks) !== key(snapshot)
}

export interface TargetingIssue {
    field: 'industries' | 'departments' | 'geography' | 'size'
    message: string
}

/**
 * Targeting that is too broad produces a meaningless report, so regeneration is
 * blocked until each dimension has at least one selection. The free-text fields
 * are optional — they sharpen the output rather than defining the search.
 */
export function targetingIssues(t: TargetSettings): TargetingIssue[] {
    const issues: TargetingIssue[] = []
    if (t.industries.length === 0) {
        issues.push({ field: 'industries', message: 'Pick at least one industry.' })
    }
    if (t.departments.length === 0) {
        issues.push({ field: 'departments', message: 'Pick at least one department.' })
    }
    if (t.sizeBands.length === 0) {
        issues.push({ field: 'size', message: 'Pick at least one company size.' })
    }
    if (t.regions.length === 0 && t.countries.length === 0) {
        issues.push({ field: 'geography', message: 'Pick at least one location.' })
    }
    return issues
}
