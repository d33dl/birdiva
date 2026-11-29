import { COUNTRY_NAMES } from '@/components/ui/CircleFlag'
import { pick, pickWeighted, rng } from './random'
import type { Lead } from './types'

/**
 * Mock lead lists. In production these come from the data providers, filtered by
 * the campaign's ICP (titles, company size, industry) and market geography.
 * Names and companies here are invented.
 */

const FIRST: Record<string, string[]> = {
    de: ['Jonas', 'Katrin', 'Matthias', 'Sabine', 'Florian', 'Anja'],
    at: ['Lukas', 'Verena', 'Stefan', 'Theresa'],
    ch: ['Reto', 'Corinne', 'Urs', 'Nadja'],
    pl: ['Tomasz', 'Agnieszka', 'Piotr', 'Magdalena', 'Krzysztof', 'Joanna'],
    cz: ['Jakub', 'Tereza', 'Ondřej', 'Lucie', 'Petr'],
    it: ['Marco', 'Giulia', 'Alessandro', 'Chiara', 'Davide', 'Francesca'],
    fr: ['Julien', 'Camille', 'Nicolas', 'Élodie'],
    es: ['Javier', 'Lucía', 'Sergio', 'Marta'],
    nl: ['Daan', 'Sanne', 'Bram', 'Lotte'],
    be: ['Pieter', 'Elise', 'Wouter'],
    se: ['Erik', 'Linnea', 'Oskar'],
    ro: ['Andrei', 'Ioana', 'Mihai'],
    gb: ['James', 'Hannah', 'Oliver', 'Sophie'],
    us: ['Michael', 'Jessica', 'Ryan', 'Lauren'],
}
const LAST: Record<string, string[]> = {
    de: ['Becker', 'Schmitt', 'Wagner', 'Hoffmann', 'Krüger', 'Neumann'],
    at: ['Gruber', 'Huber', 'Pichler', 'Steiner'],
    ch: ['Meier', 'Keller', 'Brunner', 'Frei'],
    pl: ['Nowak', 'Kowalski', 'Wiśniewska', 'Zieliński', 'Lewandowska', 'Kamiński'],
    cz: ['Novák', 'Svobodová', 'Dvořák', 'Černá', 'Procházka'],
    it: ['Rossi', 'Bianchi', 'Ferrari', 'Esposito', 'Romano', 'Colombo'],
    fr: ['Martin', 'Bernard', 'Dubois', 'Laurent'],
    es: ['García', 'Fernández', 'López', 'Martínez'],
    nl: ['de Vries', 'Jansen', 'Bakker', 'Visser'],
    be: ['Peeters', 'Janssens', 'Maes'],
    se: ['Lindqvist', 'Berg', 'Nyström'],
    ro: ['Popescu', 'Ionescu', 'Dumitru'],
    gb: ['Clarke', 'Hughes', 'Walsh', 'Turner'],
    us: ['Carter', 'Reed', 'Morgan', 'Brooks'],
}
const FALLBACK_FIRST = ['Alex', 'Sam', 'Daniel', 'Maria', 'Elena', 'Nina', 'Adrian', 'Lea']
const FALLBACK_LAST = ['Novak', 'Petrov', 'Costa', 'Ahmed', 'Silva', 'Haddad', 'Kim', 'Tanaka']

const COMPANY_STEMS = ['Nordwerk', 'Vela', 'Brio', 'Altus', 'Kestrel', 'Lumen', 'Orbis', 'Praxis', 'Strata', 'Tessera', 'Valto', 'Meridian', 'Corvus', 'Helix', 'Arcus', 'Sirion', 'Fenwick', 'Ostra', 'Quanta', 'Riva', 'Danubia', 'Vistula', 'Alpina', 'Baltic']
const INDUSTRY_SUFFIXES: Record<string, string[]> = {
    'Financial Services': ['Bank', 'Finance', 'Capital', 'Leasing', 'Insurance'],
    'Hospital & Health Care': ['Clinics', 'Health', 'Diagnostics', 'Care Group', 'Medical'],
    Automotive: ['Automotive', 'Mobility', 'Components', 'Motors'],
}
const GENERIC_SUFFIXES = ['Group', 'Systems', 'Industries', 'Holding', 'Services']

/** Weight the report's priority clusters (Geography section) higher. */
const PRIORITY_COUNTRIES = new Set(['it', 'de', 'at', 'pl', 'cz', 'nl', 'be'])

function sizeFor(next: () => number, segmentLabel: string): string {
    const m = segmentLabel.match(/(\d[\d,]*)\D+(\d[\d,]*)/)
    if (!m) return '201–500'
    const min = Number(m[1].replace(/,/g, ''))
    const max = Number(m[2].replace(/,/g, ''))
    const n = Math.round(min + next() * (max - min))
    return `~${(Math.round(n / 10) * 10).toLocaleString('en-US')} employees`
}

export interface LeadListInput {
    leadSeed: string
    leadCount: number
    countryCodes: string[]
    industries: string[]
    titles: string[]
    segmentLabel: string
}

/** The full lead list for a campaign — stable for a given seed. */
export function buildLeads(input: LeadListInput): Lead[] {
    const next = rng(input.leadSeed)
    const countries = input.countryCodes
    const weights = countries.map((c) => (PRIORITY_COUNTRIES.has(c) ? 3 : 1))
    const usedCompanies = new Set<string>()
    const leads: Lead[] = []

    for (let i = 0; i < input.leadCount; i++) {
        const cc = pickWeighted(next, countries, weights)
        const first = pick(next, FIRST[cc] ?? FALLBACK_FIRST)
        const last = pick(next, LAST[cc] ?? FALLBACK_LAST)
        const industry = pick(next, input.industries)
        const suffixes = INDUSTRY_SUFFIXES[industry] ?? GENERIC_SUFFIXES
        let company = `${pick(next, COMPANY_STEMS)} ${pick(next, suffixes)}`
        // One contact per company per list, like a real sourcing rule.
        for (let tries = 0; usedCompanies.has(company) && tries < 6; tries++) {
            company = `${pick(next, COMPANY_STEMS)} ${pick(next, suffixes)}`
        }
        usedCompanies.add(company)

        leads.push({
            id: `${input.leadSeed}:${i}`,
            name: `${first} ${last}`,
            initials: `${first[0]}${last.replace(/^(de |van )/, '')[0]}`.toUpperCase(),
            title: pick(next, input.titles),
            company,
            industry,
            companySize: sizeFor(next, input.segmentLabel),
            country: COUNTRY_NAMES[cc] ?? cc.toUpperCase(),
            countryCode: cc,
        })
    }
    return leads
}
