import { COUNTRY_NAMES } from '@/components/ui/CircleFlag'
import { REGIONS, effectiveCountries, regionLabel, type TargetSettings } from '@/lib/onboarding/targeting'
import type { IcpCandidate } from './types'

/**
 * The personas the report's ICP section recommends contacting directly. Sysadmins
 * and plant managers are left out on purpose: the report marks them as
 * influencers reached through a warm intro, not cold outreach.
 */
export const CAMPAIGN_PERSONAS = [
    {
        key: 'it-leader',
        persona: 'IT Director / CIO',
        icon: 'shield_person',
        buyingRole: 'Economic buyer + champion',
        titles: ['CIO', 'IT Director', 'Head of IT', 'VP Information Technology'],
        baseLeads: 96,
    },
    {
        key: 'security-lead',
        persona: 'IT Security Officer',
        icon: 'admin_panel_settings',
        buyingRole: 'Champion',
        titles: ['CISO', 'Information Security Officer', 'Head of IT Security', 'Security Lead'],
        baseLeads: 72,
    },
    {
        key: 'compliance-lead',
        persona: 'DPO / Compliance Manager',
        icon: 'gavel',
        buyingRole: 'Influencer',
        titles: ['Data Protection Officer', 'Head of Compliance', 'Compliance Manager', 'QHSE Manager'],
        baseLeads: 64,
    },
    {
        key: 'executive',
        persona: 'Managing Director',
        icon: 'account_balance',
        buyingRole: 'Decision-maker',
        titles: ['Managing Director', 'CEO', 'General Manager', 'COO'],
        baseLeads: 84,
    },
] as const

const BAND_BOUNDS: Record<string, [number, number]> = {
    '1-10': [1, 10],
    '11-50': [11, 50],
    '51-200': [51, 200],
    '201-500': [201, 500],
    '501-1000': [501, 1000],
    '1001-5000': [1001, 5000],
    '5001-10000': [5001, 10000],
    '10001+': [10001, Infinity],
}

const fmt = (n: number) => n.toLocaleString('en-US')

/** "Mid-market 51–500" from the selected employee bands. */
export function segmentLabel(sizeBands: string[]): string {
    const bounds = sizeBands.map((b) => BAND_BOUNDS[b]).filter(Boolean)
    if (bounds.length === 0) return 'All company sizes'
    const min = Math.min(...bounds.map((b) => b[0]))
    const max = Math.max(...bounds.map((b) => b[1]))
    const kind = max <= 50 ? 'Small business' : min > 1000 ? 'Enterprise' : 'Mid-market'
    const range = max === Infinity ? `${fmt(min)}+` : `${fmt(min)}–${fmt(max)}`
    return `${kind} ${range}`
}

/** "Europe", "Europe + Australia" or "Germany, Poland". */
export function marketLabel(t: TargetSettings): string {
    const regions = t.regions.map(regionLabel)
    const extra = t.countries.map((c) => COUNTRY_NAMES[c] ?? c.toUpperCase())
    if (regions.length === 0) return extra.length ? extra.join(', ') : 'Any market'
    return extra.length ? `${regions.join(', ')} + ${extra.join(', ')}` : regions.join(', ')
}

/** Countries the lead list can draw from; regions without a country list are skipped. */
export function campaignCountries(t: TargetSettings): string[] {
    const codes = effectiveCountries(t)
    return codes.length ? codes : REGIONS[0].countries
}

/** Every campaign the current report supports — one per contactable ICP persona. */
export function campaignCandidates(t: TargetSettings): IcpCandidate[] {
    const segment = segmentLabel(t.sizeBands)
    const markets = marketLabel(t)
    const countryCodes = campaignCountries(t)
    // Wider targeting means a longer list, within a range one sender can work.
    const breadth = Math.min(1.5, 0.7 + 0.1 * t.sizeBands.length + 0.02 * countryCodes.length)

    return CAMPAIGN_PERSONAS.map((p) => ({
        key: p.key,
        persona: p.persona,
        icon: p.icon,
        buyingRole: p.buyingRole,
        titles: [...p.titles],
        segmentLabel: segment,
        marketLabel: markets,
        countryCodes,
        industries: t.industries.length ? t.industries : ['Financial Services'],
        name: `${p.persona} · ${segment} · ${markets}`,
        leadCount: Math.round((p.baseLeads * breadth) / 4) * 4,
    }))
}
