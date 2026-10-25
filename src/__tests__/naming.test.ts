import { describe, expect, it } from 'vitest'
import { companyNameFrom } from '@/lib/mock-data/onboarding'
import { validateWebsite } from '@/lib/onboarding/validate'

const site = (input: string) => {
    const r = validateWebsite(input)
    if (!r.ok) throw new Error(`expected ${input} to validate: ${r.error}`)
    return r.value
}
const deck = (filename: string) => ({ kind: 'deck' as const, filename, size: 1000 })

describe('companyNameFrom — websites', () => {
    it('uses the registrable name', () => {
        expect(companyNameFrom(site('acme.com'))).toBe('Acme')
        expect(companyNameFrom(site('www.acme.co.uk'))).toBe('Acme')
    })

    it('skips service subdomains', () => {
        expect(companyNameFrom(site('shop.acme.com'))).toBe('Acme')
        expect(companyNameFrom(site('app.acme.io'))).toBe('Acme')
    })

    it('keeps a meaningful subdomain', () => {
        expect(companyNameFrom(site('northwind.acme.com'))).toBe('Northwind')
    })

    it('title-cases hyphenated names', () => {
        expect(companyNameFrom(site('my-company.io'))).toBe('My Company')
    })

    it('shows international domains as typed, not as punycode', () => {
        expect(companyNameFrom(site('münchen.de'))).toBe('München')
    })
})

describe('companyNameFrom — decks', () => {
    it('strips generic words', () => {
        expect(companyNameFrom(deck('Acme Pitch Deck v2.pdf'))).toBe('Acme')
        expect(companyNameFrom(deck('ACME_Series_A.pdf'))).toBe('ACME Series A')
    })

    it('falls back to the raw filename when stripping leaves nothing', () => {
        // Previously these all produced "Your company"
        expect(companyNameFrom(deck('Pitch Deck Final v2 2026.pdf'))).toBe('Pitch Deck Final V2 2026')
        expect(companyNameFrom(deck('deck.pdf'))).toBe('Deck')
        expect(companyNameFrom(deck('2026.pdf'))).toBe('2026')
    })

    it('still has a last resort', () => {
        expect(companyNameFrom(null)).toBe('Your company')
        expect(companyNameFrom(deck('.pdf'))).toBe('Your company')
    })
})

describe('validateWebsite — hardening', () => {
    it('rejects credentials in the URL', () => {
        expect(validateWebsite('https://user:pass@acme.com').ok).toBe(false)
    })

    it('rejects a mailto smuggled through the scheme prefix', () => {
        expect(validateWebsite('mailto:someone@acme.com').ok).toBe(false)
    })

    it('still accepts ordinary input', () => {
        expect(validateWebsite('acme.com').ok).toBe(true)
        expect(validateWebsite('https://www.acme.com/pricing?x=1').ok).toBe(true)
    })
})
