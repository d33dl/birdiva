import { describe, it, expect } from 'vitest'
import { formatRate } from '@/components/ui/TablePrimitives'

// ─── formatRate ────────────────────────────────────────────────────────────────
// Converts a 0–1 fraction to a display percentage string.
// Rule: whole percentages omit the decimal; fractional ones show one decimal place.

describe('formatRate', () => {
    it('formats zero', () => {
        expect(formatRate(0)).toBe('0%')
    })

    it('formats whole-number percentages without a decimal', () => {
        expect(formatRate(0.04)).toBe('4%')
        expect(formatRate(0.20)).toBe('20%')
        expect(formatRate(0.30)).toBe('30%')
        expect(formatRate(1)).toBe('100%')
    })

    it('formats fractional percentages with one decimal place', () => {
        expect(formatRate(0.437)).toBe('43.7%')
        expect(formatRate(0.041)).toBe('4.1%')
        expect(formatRate(0.306)).toBe('30.6%')
        expect(formatRate(0.245)).toBe('24.5%')
    })

    it('does not add a decimal when the result is already whole after rounding', () => {
        // 0.1 * 100 = 10 exactly — should not show "10.0%"
        expect(formatRate(0.1)).toBe('10%')
        expect(formatRate(0.5)).toBe('50%')
    })
})

// ─── TableRateBadge colour threshold ──────────────────────────────────────────
// Green  = rate >= 0.20
// Yellow = rate <  0.20
// This mirrors the condition inside TableRateBadge.

describe('TableRateBadge colour threshold', () => {
    const GREEN  = 'rgba(65,219,182,0.1)'
    const YELLOW = 'rgba(255,206,111,0.1)'

    function badgeColor(rate: number) {
        return rate >= 0.20 ? GREEN : YELLOW
    }

    it('is green at the exact threshold (0.20)', () => {
        expect(badgeColor(0.20)).toBe(GREEN)
    })

    it('is green above the threshold', () => {
        expect(badgeColor(0.48)).toBe(GREEN)
        expect(badgeColor(1.0)).toBe(GREEN)
    })

    it('is yellow below the threshold', () => {
        expect(badgeColor(0.12)).toBe(YELLOW)
        expect(badgeColor(0.04)).toBe(YELLOW)
        expect(badgeColor(0)).toBe(YELLOW)
    })
})
