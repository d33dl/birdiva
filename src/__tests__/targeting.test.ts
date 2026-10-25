import { describe, expect, it } from 'vitest'
import {
    DEFAULT_TARGETING,
    SEGMENTS,
    effectiveCountries,
    segmentsFromBrief,
    sourceMaterialChanged,
    summariseTargeting,
    targetingChanged,
    targetingIssues,
} from '@/lib/onboarding/targeting'

describe('segmentsFromBrief', () => {
    it('matches the default onboarding brief', () => {
        const brief =
            'Mid-market companies in Central and Eastern Europe. Focus industries: financial services, healthcare, and automotive manufacturing.'
        expect(segmentsFromBrief(brief)).toEqual([
            'Automotive',
            'Financial Services',
            'Hospital & Health Care',
        ])
    })

    it('prefers the longer phrase over a shorter overlapping one', () => {
        // "automotive manufacturing" must not also pull in generic manufacturing
        expect(segmentsFromBrief('automotive manufacturing')).toEqual(['Automotive'])
        expect(segmentsFromBrief('manufacturing')).toContain('Machinery')
    })

    it('honours taxonomy names written verbatim', () => {
        expect(segmentsFromBrief('We sell into Semiconductors')).toEqual(['Semiconductors'])
    })

    it('returns nothing when no industry is mentioned', () => {
        expect(segmentsFromBrief('companies with more than 50 staff')).toEqual([])
    })

    it('only ever returns valid taxonomy entries', () => {
        const all = segmentsFromBrief('fintech healthcare saas logistics energy public sector')
        expect(all.every((s) => SEGMENTS.includes(s))).toBe(true)
    })
})

describe('effectiveCountries', () => {
    it('expands locations and merges added countries without duplicates', () => {
        const countries = effectiveCountries({
            ...DEFAULT_TARGETING,
            regions: ['north-america'],
            countries: ['us', 'au'],
        })
        expect(countries).toContain('au')
        expect(countries.filter((c) => c === 'us')).toHaveLength(1)
        expect(countries).toHaveLength(4) // us, ca, mx + au
    })
})

describe('targetingChanged', () => {
    it('is false against an identical snapshot regardless of ordering', () => {
        const a = { ...DEFAULT_TARGETING, industries: ['Banking', 'Retail'] }
        const b = { ...DEFAULT_TARGETING, industries: ['Retail', 'Banking'] }
        expect(targetingChanged(a, b)).toBe(false)
    })

    it('is true once a setting actually differs', () => {
        expect(
            targetingChanged({ ...DEFAULT_TARGETING, regions: ['europe', 'africa'] }, DEFAULT_TARGETING)
        ).toBe(true)
    })

    it('notices a change to the positioning copy', () => {
        expect(
            targetingChanged({ ...DEFAULT_TARGETING, problem: 'Something new' }, DEFAULT_TARGETING)
        ).toBe(true)
    })

    it('is false when there is no snapshot to compare against', () => {
        expect(targetingChanged(DEFAULT_TARGETING, null)).toBe(false)
    })
})

describe('summariseTargeting', () => {
    it('reads as size · location · industry count', () => {
        expect(summariseTargeting(DEFAULT_TARGETING)).toBe(
            '51-200, 201-500 employees · Europe · 3 industries'
        )
    })
})

describe('sourceMaterialChanged', () => {
    const deck = (filename: string, size = 1000) => ({ kind: 'deck' as const, filename, size })

    it('is false when nothing has been added since generation', () => {
        expect(sourceMaterialChanged([deck('a.pdf')], [deck('a.pdf')])).toBe(false)
    })

    it('ignores ordering', () => {
        expect(
            sourceMaterialChanged([deck('b.pdf'), deck('a.pdf')], [deck('a.pdf'), deck('b.pdf')])
        ).toBe(false)
    })

    it('is true once a supporting deck is added', () => {
        expect(sourceMaterialChanged([deck('a.pdf'), deck('b.pdf')], [deck('a.pdf')])).toBe(true)
    })

    it('is true once a supporting deck is removed', () => {
        expect(sourceMaterialChanged([], [deck('a.pdf')])).toBe(true)
    })

    it('notices a same-named file of a different size', () => {
        expect(sourceMaterialChanged([deck('a.pdf', 2000)], [deck('a.pdf', 1000)])).toBe(true)
    })

    it('is false before the first generation', () => {
        expect(sourceMaterialChanged([deck('a.pdf')], null)).toBe(false)
    })
})


describe('targetingIssues', () => {
    it('passes the defaults', () => {
        expect(targetingIssues(DEFAULT_TARGETING)).toEqual([])
    })

    it('requires every targeting dimension', () => {
        const empty = {
            ...DEFAULT_TARGETING,
            industries: [],
            departments: [],
            sizeBands: [],
            regions: [],
            countries: [],
        }
        expect(targetingIssues(empty).map((i) => i.field)).toEqual([
            'industries',
            'departments',
            'size',
            'geography',
        ])
    })

    it('accepts a country in place of a broad location', () => {
        const byCountry = { ...DEFAULT_TARGETING, regions: [], countries: ['au'] }
        expect(targetingIssues(byCountry)).toEqual([])
    })

    it('does not require the positioning copy', () => {
        const noCopy = { ...DEFAULT_TARGETING, problem: '', solution: '', signals: '' }
        expect(targetingIssues(noCopy)).toEqual([])
    })
})
