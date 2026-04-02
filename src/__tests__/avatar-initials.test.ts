import { describe, it, expect } from 'vitest'

// Initials extraction logic — mirrors the inline expression used in
// CampaignTable and SenderTable:
//   name.split(' ').map(w => w[0]).join('').slice(0, 2)

const initials = (name: string) =>
    name.split(' ').map(w => w[0]).join('').slice(0, 2)

describe('avatar initials extraction', () => {
    it('takes the first letter of first and last name', () => {
        expect(initials('Alexandra Johnson')).toBe('AJ')
        expect(initials('Marcus Rivera')).toBe('MR')
        expect(initials('Priya Sharma')).toBe('PS')
        expect(initials('Tom Eriksson')).toBe('TE')
    })

    it('returns a single letter for a one-word name', () => {
        expect(initials('Fura')).toBe('F')
    })

    it('caps at two characters for names with three or more words', () => {
        expect(initials('Tom Erik Larsson')).toBe('TE')
        expect(initials('A B C D')).toBe('AB')
    })

    it('returns an empty string for an empty input', () => {
        expect(initials('')).toBe('')
    })
})
