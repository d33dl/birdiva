import { describe, expect, it } from 'vitest'
import {
    anchorFromPoint,
    keyboardAnchor,
    pinTop,
    groupBySection,
    numberComments,
    summariseComments,
    type ReportComment,
} from '@/lib/onboarding/comments'

const rect = { left: 100, top: 200, width: 1000, height: 400 }
const c = (id: string, sectionKey: string, createdAt: number): ReportComment => ({
    id, sectionKey, x: 0.5, y: 40, body: id, createdAt,
})

describe('anchorFromPoint', () => {
    it('stores both coordinates as fractions of the block, so pins survive a reflow', () => {
        expect(anchorFromPoint('icp', { clientX: 600, clientY: 300 }, rect)).toEqual({
            sectionKey: 'icp', x: 0.5, y: 0.25,
        })
    })

    it('keeps pins inside the block edges', () => {
        const topLeft = anchorFromPoint('icp', { clientX: 100, clientY: 200 }, rect)
        expect(topLeft.x).toBeCloseTo(14 / 1000)
        expect(topLeft.y).toBeCloseTo(14 / 400)
        const bottomRight = anchorFromPoint('icp', { clientX: 1100, clientY: 600 }, rect)
        expect(bottomRight.x).toBeCloseTo(1 - 14 / 1000)
        expect(bottomRight.y).toBeCloseTo(1 - 14 / 400)
    })

    it('never places a pin outside its block, even far past the edge', () => {
        const a = anchorFromPoint('icp', { clientX: -500, clientY: 9999 }, rect)
        expect(a.x).toBeGreaterThan(0)
        expect(a.y).toBeLessThan(1)
    })

    it('survives a zero-width block', () => {
        const a = anchorFromPoint('icp', { clientX: 0, clientY: 0 }, { ...rect, width: 0 })
        expect(Number.isFinite(a.x)).toBe(true)
    })
})

describe('keyboardAnchor', () => {
    it('gives each keyboard-placed pin its own spot', () => {
        const spots = Array.from({ length: 6 }, (_, n) => keyboardAnchor('icp', n, { width: 1000, height: 400 }))
        const keys = new Set(spots.map((s) => `${s.x.toFixed(3)}:${s.y.toFixed(3)}`))
        expect(keys.size).toBe(6)
        spots.forEach((s) => {
            expect(s.x).toBeLessThanOrEqual(0.92)
            expect(s.y).toBeLessThanOrEqual(0.95)
        })
    })
})

describe('pinTop', () => {
    it('renders fractions as a clamped percentage', () => {
        expect(pinTop(0.25)).toBe('clamp(14px, 25%, calc(100% - 14px))')
    })

    it('keeps legacy px positions working', () => {
        expect(pinTop(120)).toBe('120px')
    })
})

describe('numberComments', () => {
    it('numbers by creation order, regardless of array order', () => {
        const n = numberComments([c('b', 's', 2), c('a', 's', 1), c('c', 's', 3)])
        expect([n.get('a'), n.get('b'), n.get('c')]).toEqual([1, 2, 3])
    })
})

describe('groupBySection', () => {
    it('groups in report order and drops empty blocks', () => {
        const sections = [{ key: 'summary' }, { key: 'icp' }, { key: 'accounts' }]
        const groups = groupBySection(
            [c('x', 'accounts', 1), c('y', 'summary', 2), c('z', 'accounts', 3)],
            sections
        )
        expect(groups.map((g) => g.section.key)).toEqual(['summary', 'accounts'])
        expect(groups[1].comments.map((k) => k.id)).toEqual(['x', 'z'])
    })
})

describe('summariseComments', () => {
    it('pluralises comments and blocks independently', () => {
        expect(summariseComments([c('a', 's', 1)])).toBe('1 comment on 1 block')
        expect(summariseComments([c('a', 's', 1), c('b', 's', 2)])).toBe('2 comments on 1 block')
        expect(summariseComments([c('a', 's', 1), c('b', 't', 2), c('d', 't', 3)])).toBe(
            '3 comments on 2 blocks'
        )
    })
})
