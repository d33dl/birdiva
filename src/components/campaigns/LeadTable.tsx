'use client'

import { useMemo, useState } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { Chip } from '@/components/ui/Chip'
import { CircleFlag } from '@/components/ui/CircleFlag'
import type { LeadOutcome, LeadStage } from '@/lib/campaigns/simulate'
import type { Lead } from '@/lib/campaigns/types'
import { SENTIMENT_LABEL } from '@/lib/campaigns/inbox'
import { TABLE_BORDER, TABLE_ROW_HEIGHT } from '@/components/ui/TablePrimitives'
import { dayLabel } from './shared'

const STAGE_LABEL: Record<LeadStage, string> = {
    queued: 'Queued',
    invited: 'Request sent',
    connected: 'Connected',
    replied: 'Replied',
    'no-response': 'No response',
}

const STAGE_ORDER: Record<LeadStage, number> = {
    replied: 0,
    connected: 1,
    invited: 2,
    'no-response': 3,
    queued: 4,
}

type Props =
    | {
          mode: 'review'
          leads: Lead[]
          excluded: string[]
          onExcludedChange: (ids: string[]) => void
      }
    | {
          mode: 'status'
          outcomes: LeadOutcome[]
      }

/**
 * A campaign's lead list. In review mode each lead can be left out before launch;
 * in status mode it shows where each lead is in the sequence.
 */
export function LeadTable(props: Props) {
    // Status view: the leads furthest along (replies first) at the top.
    const rows =
        props.mode === 'review'
            ? props.leads
            : [...props.outcomes].sort((a, b) => STAGE_ORDER[a.stage] - STAGE_ORDER[b.stage]).map((o) => o.lead)
    const [country, setCountry] = useState<string | null>(null)

    const countries = useMemo(() => {
        const counts = new Map<string, { name: string; count: number }>()
        for (const l of rows) {
            const row = counts.get(l.countryCode) ?? { name: l.country, count: 0 }
            row.count++
            counts.set(l.countryCode, row)
        }
        return [...counts.entries()].sort((a, b) => b[1].count - a[1].count)
    }, [rows])

    const excluded = props.mode === 'review' ? new Set(props.excluded) : new Set<string>()
    const visible = country ? rows.filter((l) => l.countryCode === country) : rows
    const outcomeById =
        props.mode === 'status' ? new Map(props.outcomes.map((o) => [o.lead.id, o])) : new Map<string, LeadOutcome>()

    function setIncluded(ids: string[], include: boolean) {
        if (props.mode !== 'review') return
        const next = new Set(props.excluded)
        for (const id of ids) {
            if (include) next.delete(id)
            else next.add(id)
        }
        props.onExcludedChange([...next])
    }

    const visibleIds = visible.map((l) => l.id)
    const visibleIncluded = visibleIds.filter((id) => !excluded.has(id)).length

    return (
        <div className="cmp-leads">
            <div className="cmp-leads-filters" role="group" aria-label="Filter by country">
                <Chip size="sm" tone={country === null ? 'accent' : 'default'} pressed={country === null} onClick={() => setCountry(null)}>
                    All markets · {rows.length}
                </Chip>
                {countries.map(([code, { name, count }]) => (
                    <Chip
                        key={code}
                        size="sm"
                        tone={country === code ? 'accent' : 'default'}
                        pressed={country === code}
                        leading={<CircleFlag code={code} size="xs" />}
                        onClick={() => setCountry(country === code ? null : code)}
                    >
                        {name} · {count}
                    </Chip>
                ))}
            </div>

            {props.mode === 'review' && (
                <div className="cmp-leads-bulk">
                    <span className="cmp-muted">
                        {visibleIncluded} of {visible.length} {country ? 'in this market' : 'leads'} included
                    </span>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIncluded(visibleIds, visibleIncluded < visible.length)}
                    >
                        {visibleIncluded < visible.length ? 'Include all' : 'Leave all out'}
                    </Button>
                </div>
            )}

            <div className="cmp-table-wrap" style={{ border: TABLE_BORDER }}>
                <table className="cmp-table" style={{ ['--cmp-row-h' as string]: `${TABLE_ROW_HEIGHT}px` }}>
                    <thead>
                        <tr>
                            {props.mode === 'review' && <th scope="col" className="cmp-col-check"><span className="sr-only">Include</span></th>}
                            <th scope="col">Lead</th>
                            <th scope="col">Company</th>
                            <th scope="col">Size</th>
                            <th scope="col">Market</th>
                            {props.mode === 'status' && <th scope="col">Status</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {visible.map((lead) => {
                            const out = outcomeById.get(lead.id)
                            const isOut = excluded.has(lead.id)
                            return (
                                <tr key={lead.id} data-excluded={isOut || undefined}>
                                    {props.mode === 'review' && (
                                        <td className="cmp-col-check">
                                            <Checkbox
                                                checked={!isOut}
                                                onChange={(e) => setIncluded([lead.id], e.target.checked)}
                                                aria-label={`Include ${lead.name}`}
                                            />
                                        </td>
                                    )}
                                    <td>
                                        <span className="cmp-lead">
                                            <Avatar type="client" initials={lead.initials} size="sm" alt="" />
                                            <span className="cmp-lead-copy">
                                                <span className="cmp-lead-name">{lead.name}</span>
                                                <span className="cmp-muted">{lead.title}</span>
                                            </span>
                                        </span>
                                    </td>
                                    <td>
                                        <span className="cmp-lead-copy">
                                            <span>{lead.company}</span>
                                            <span className="cmp-muted">{lead.industry}</span>
                                        </span>
                                    </td>
                                    <td className="cmp-muted">{lead.companySize}</td>
                                    <td>
                                        <span className="cmp-market">
                                            <CircleFlag code={lead.countryCode} size="xs" />
                                            {lead.country}
                                        </span>
                                    </td>
                                    {props.mode === 'status' && out && (
                                        <td>
                                            <span className="cmp-lead-copy">
                                                <Chip size="sm" tone={out.stage === 'replied' ? 'success' : out.stage === 'connected' ? 'accent' : 'default'}>
                                                    {out.stage === 'replied' && out.sentiment
                                                        ? `Replied · ${SENTIMENT_LABEL[out.sentiment]}`
                                                        : STAGE_LABEL[out.stage]}
                                                </Chip>
                                                {out.stage === 'queued' && (
                                                    <span className="cmp-muted">Scheduled for {dayLabel(out.invitedDay + 0.01).toLowerCase()}</span>
                                                )}
                                            </span>
                                        </td>
                                    )}
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
