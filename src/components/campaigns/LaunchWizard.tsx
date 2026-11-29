'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Callout } from '@/components/ui/Callout'
import { Card } from '@/components/ui/Card'
import { CheckPill } from '@/components/ui/CheckPill'
import { Checkbox } from '@/components/ui/Checkbox'
import { Chip } from '@/components/ui/Chip'
import { HealthBadge } from '@/components/ui/HealthBadge'
import { Icon } from '@/components/ui/Icon'
import { Note } from '@/components/ui/Note'
import { Select } from '@/components/ui/Select'
import { StageList } from '@/components/ui/StageList'
import { StepIndicator } from '@/components/ui/StepIndicator'
import { dailyCapacity } from '@/lib/campaigns/simulate'
import { useCampaigns } from '@/lib/campaigns/store'
import { leadsFor, useCampaignModel } from '@/lib/campaigns/useCampaignViews'
import type { CampaignSchedule, CampaignView, Weekday } from '@/lib/campaigns/types'
import { AddSenderDrawer } from './AddSenderDrawer'
import { LeadTable } from './LeadTable'
import { CampaignPage, PageHeader, PhaseChip, fmt } from './shared'

type StepKey = 'icps' | 'sender' | 'leads' | 'schedule' | 'launch'

const STEP_LABEL: Record<StepKey, string> = {
    icps: 'Choose ICPs',
    sender: 'LinkedIn sender',
    leads: 'Review leads',
    schedule: 'Limits & schedule',
    launch: 'Launch',
}

const DAYS: { key: Weekday; label: string }[] = [
    { key: 'mon', label: 'Mon' },
    { key: 'tue', label: 'Tue' },
    { key: 'wed', label: 'Wed' },
    { key: 'thu', label: 'Thu' },
    { key: 'fri', label: 'Fri' },
    { key: 'sat', label: 'Sat' },
    { key: 'sun', label: 'Sun' },
]

const LIMITS = [10, 15, 20, 25, 30, 40].map((n) => ({
    value: String(n),
    label: n === 20 ? '20 a day (recommended)' : `${n} a day`,
}))
const HOURS = Array.from({ length: 15 }, (_, i) => i + 6).map((h) => ({ value: String(h), label: `${String(h).padStart(2, '0')}:00` }))
const TIMEZONES = [
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Europe/Berlin', label: 'Berlin (CET)' },
    { value: 'Europe/Warsaw', label: 'Warsaw (CET)' },
    { value: 'Europe/Bucharest', label: 'Bucharest (EET)' },
    { value: 'America/New_York', label: 'New York (ET)' },
]

const LAUNCH_STAGES = [
    { key: 'create', label: 'Creating campaigns in GetSales' },
    { key: 'lists', label: 'Uploading lead lists' },
    { key: 'messages', label: 'Personalising first messages' },
    { key: 'schedule', label: 'Scheduling the first requests' },
]
const LAUNCH_STAGE_MS = 900

const included = (v: CampaignView) => v.leadCount - v.excludedLeadIds.length

/**
 * Launch flow. Report drafts (or one refreshed version, with `campaignId`) are
 * picked, given a sender, reviewed lead by lead, scheduled and started.
 */
export function LaunchWizard({ campaignId, icpKey }: { campaignId: string | null; icpKey: string | null }) {
    const router = useRouter()
    const { views } = useCampaignModel(5000)
    const senders = useCampaigns((s) => s.senders)
    const savedSchedule = useCampaigns((s) => s.schedule)
    const setDraftExclusions = useCampaigns((s) => s.setDraftExclusions)
    const launch = useCampaigns((s) => s.launch)

    const pending = useMemo(() => views.filter((v) => v.isDraft), [views])
    const single = campaignId ? pending.find((v) => v.id === campaignId) ?? null : null
    const candidates = campaignId ? (single ? [single] : []) : pending

    // Fixed when the flow opens, so connecting a sender mid-way does not remove a step under the user.
    const [steps] = useState<StepKey[]>(() =>
        campaignId
            ? [...(senders.length ? [] : (['sender'] as StepKey[])), 'leads', 'schedule', 'launch']
            : ['icps', 'sender', 'leads', 'schedule', 'launch']
    )
    const [step, setStep] = useState<StepKey>(steps[0])
    const [selected, setSelected] = useState<string[]>(() => {
        if (campaignId) return [campaignId]
        const ready = pending.filter((v) => v.phase !== 'generating')
        if (icpKey) return ready.filter((v) => v.icpKey === icpKey).map((v) => v.id)
        return ready.map((v) => v.id)
    })
    const [leadTab, setLeadTab] = useState<string | null>(null)
    const [schedule, setScheduleState] = useState<CampaignSchedule>(savedSchedule)
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [launching, setLaunching] = useState<number | null>(null)
    const headingRef = useRef<HTMLHeadingElement>(null)

    const chosen = candidates.filter((v) => selected.includes(v.id) && v.phase !== 'generating')
    const activeTab = chosen.find((v) => v.id === leadTab) ?? chosen[0]
    const stepIndex = steps.indexOf(step)
    const totalLeads = chosen.reduce((s, v) => s + included(v), 0)

    // Move focus to the new step's heading so keyboard and screen-reader users follow along
    // (not on first load, which would scroll past the page header).
    const firstStep = useRef(true)
    useEffect(() => {
        if (firstStep.current) {
            firstStep.current = false
            return
        }
        headingRef.current?.focus()
    }, [step])

    if (launching === null && candidates.length === 0) {
        return (
            <CampaignPage>
                <PageHeader title="Launch campaigns" />
                <Callout
                    title="Nothing waiting to launch"
                    action={
                        <Link href="/automation/automation">
                            <Button variant="primary" size="sm">Go to campaigns</Button>
                        </Link>
                    }
                >
                    Every campaign from your report is already running or finished.
                </Callout>
            </CampaignPage>
        )
    }

    const canContinue =
        (step === 'icps' && chosen.length > 0) ||
        (step === 'sender' && senders.length > 0) ||
        (step === 'leads' && chosen.every((v) => included(v) > 0)) ||
        (step === 'schedule' && schedule.days.length > 0 && schedule.endHour > schedule.startHour)

    function go(delta: number) {
        const next = steps[stepIndex + delta]
        if (next) setStep(next)
    }

    function start() {
        setLaunching(0)
        let i = 0
        const id = window.setInterval(() => {
            i += 1
            if (i < LAUNCH_STAGES.length) {
                setLaunching(i)
                return
            }
            window.clearInterval(id)
            launch(chosen, schedule)
            router.push(`/automation/dashboard?launched=${chosen.length}`)
        }, LAUNCH_STAGE_MS)
    }

    const longestDays = Math.max(
        0,
        ...chosen.map((v) => Math.ceil(included(v) / dailyCapacity({ schedule, senderIds: senders.map((s) => s.id) })))
    )

    return (
        <CampaignPage>
            <PageHeader
                back={
                    <Link href="/automation/automation" className="cmp-back">
                        <Icon name="arrow_back" size={16} /> Campaigns
                    </Link>
                }
                title={single ? `Launch ${single.name}` : 'Launch campaigns'}
                subtitle={
                    single
                        ? 'A fresh lead list with what the last run taught us. Review it, then start.'
                        : 'Each ICP from your GTM report becomes a LinkedIn campaign aimed at your target markets.'
                }
            />

            <StepIndicator steps={steps.map((k) => ({ key: k, label: STEP_LABEL[k] }))} currentKey={step} />

            <Card padding="lg" gap={24}>
                <h2 className="cmp-step-title" tabIndex={-1} ref={headingRef}>
                    {STEP_LABEL[step]}
                </h2>

                {step === 'icps' && (
                    <div className="cmp-icp-list">
                        {pending.some((v) => v.phase === 'generating') && (
                            <Note tone="info">Your report is regenerating. Its campaigns can be picked once it finishes.</Note>
                        )}
                        {candidates.map((v) => {
                            const isOn = selected.includes(v.id)
                            const disabled = v.phase === 'generating'
                            return (
                                <Card
                                    key={v.id}
                                    padding="sm"
                                    tone={isOn && !disabled ? 'muted' : 'default'}
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 8 }}
                                >
                                    <Checkbox
                                        checked={isOn && !disabled}
                                        disabled={disabled}
                                        aria-label={`Launch ${v.name}`}
                                        onChange={(e) =>
                                            setSelected((cur) =>
                                                e.target.checked ? [...cur, v.id] : cur.filter((id) => id !== v.id)
                                            )
                                        }
                                    />
                                    <span className="cmp-icp-icon" aria-hidden="true">
                                        <Icon name={v.icon} size={20} />
                                    </span>
                                    <span className="cmp-icp-copy">
                                        <span className="cmp-icp-name">{v.name}</span>
                                        <span className="cmp-muted">
                                            {v.buyingRole} · {v.titles.slice(0, 3).join(', ')}
                                        </span>
                                    </span>
                                    <span className="cmp-icp-meta">
                                        {v.version > 1 && <Chip size="sm" tone="accent">v{v.version}</Chip>}
                                        {disabled && <PhaseChip phase="generating" />}
                                        <span className="cmp-icp-leads">{fmt(included(v))} leads</span>
                                    </span>
                                </Card>
                            )
                        })}
                        <p className="cmp-muted">
                            Sysadmins and plant managers from the report are not here: they are reached through a warm intro, not
                            cold outreach.
                        </p>
                    </div>
                )}

                {step === 'sender' && (
                    <div className="cmp-stack">
                        {senders.length === 0 ? (
                            <Callout
                                tone="warning"
                                icon="person_alert"
                                title="Add a LinkedIn sender to continue"
                                action={
                                    <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
                                        Add sender
                                    </Button>
                                }
                            >
                                Campaigns send from a real LinkedIn profile. Connect yours and every campaign can use it.
                            </Callout>
                        ) : (
                            <>
                                {senders.map((s) => (
                                    <Card key={s.id} padding="sm" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                        <Avatar type="client" initials={s.initials} size="md" alt="" />
                                        <span className="cmp-sender-copy">
                                            <span className="cmp-sender-name">{s.name}</span>
                                            <span className="cmp-muted">{s.headline}</span>
                                        </span>
                                        <HealthBadge status={s.health} />
                                    </Card>
                                ))}
                                <div>
                                    <Button variant="secondary" size="sm" onClick={() => setDrawerOpen(true)}>
                                        <Icon name="add" size={16} /> Add another sender
                                    </Button>
                                </div>
                                <p className="cmp-muted">
                                    {chosen.length === 1 ? 'This campaign sends' : `All ${chosen.length} campaigns send`} from{' '}
                                    {senders.length === 1 ? 'this profile' : `these ${senders.length} profiles`}. More senders
                                    work through the lists faster.
                                </p>
                            </>
                        )}
                    </div>
                )}

                {step === 'leads' && activeTab && (
                    <div className="cmp-stack">
                        {chosen.length > 1 && (
                            <div className="cmp-tabs" role="group" aria-label="Campaign">
                                {chosen.map((v) => (
                                    <Chip
                                        key={v.id}
                                        tone={v.id === activeTab.id ? 'accent' : 'default'}
                                        pressed={v.id === activeTab.id}
                                        leading={<Icon name={v.icon} size={16} />}
                                        onClick={() => setLeadTab(v.id)}
                                    >
                                        {v.persona} · {fmt(included(v))}
                                    </Chip>
                                ))}
                            </div>
                        )}
                        <Card padding="sm" tone="muted" className="cmp-brief">
                            <BriefItem label="ICP" value={`${activeTab.persona} (${activeTab.buyingRole.toLowerCase()})`} />
                            <BriefItem label="Titles" value={activeTab.titles.join(', ')} />
                            <BriefItem label="Company size" value={/\d/.test(activeTab.segmentLabel) ? `${activeTab.segmentLabel} employees` : activeTab.segmentLabel} />
                            <BriefItem label="Markets" value={activeTab.marketLabel} />
                            <BriefItem label="Industries" value={activeTab.industries.join(', ')} />
                        </Card>
                        {activeTab.learnings.length > 0 && (
                            <Note tone="success" icon="auto_awesome">
                                Built on v{activeTab.version - 1}: {activeTab.learnings[0]}
                            </Note>
                        )}
                        <LeadTable
                            mode="review"
                            leads={leadsFor(activeTab)}
                            excluded={activeTab.excludedLeadIds}
                            onExcludedChange={(ids) => setDraftExclusions(activeTab.id, ids)}
                        />
                    </div>
                )}

                {step === 'schedule' && (
                    <div className="cmp-schedule">
                        <div className="cmp-field">
                            <span id="limit-label" className="cmp-field-label">Connection requests per sender</span>
                            <Select
                                className="cmp-select"
                                labelId="limit-label"
                                options={LIMITS}
                                value={String(schedule.dailyLimit)}
                                onChange={(v) => setScheduleState({ ...schedule, dailyLimit: Number(v) })}
                            />
                            {schedule.dailyLimit > 25 && (
                                <Note tone="warning">Above 25 a day, new LinkedIn accounts are more likely to be restricted.</Note>
                            )}
                        </div>
                        <div className="cmp-field">
                            <span id="days-label" className="cmp-field-label">Sending days</span>
                            <div className="cmp-days" role="group" aria-labelledby="days-label">
                                {DAYS.map((d) => (
                                    <CheckPill
                                        key={d.key}
                                        label={d.label}
                                        checked={schedule.days.includes(d.key)}
                                        onChange={() =>
                                            setScheduleState({
                                                ...schedule,
                                                days: schedule.days.includes(d.key)
                                                    ? schedule.days.filter((x) => x !== d.key)
                                                    : DAYS.map((x) => x.key).filter((k) => k === d.key || schedule.days.includes(k)),
                                            })
                                        }
                                    />
                                ))}
                            </div>
                            {schedule.days.length === 0 && <Note tone="error">Pick at least one day.</Note>}
                        </div>
                        <div className="cmp-field-row">
                            <div className="cmp-field">
                                <span id="from-label" className="cmp-field-label">From</span>
                                <Select
                                    className="cmp-select"
                                    labelId="from-label"
                                    options={HOURS}
                                    value={String(schedule.startHour)}
                                    onChange={(v) => setScheduleState({ ...schedule, startHour: Number(v) })}
                                />
                            </div>
                            <div className="cmp-field">
                                <span id="to-label" className="cmp-field-label">Until</span>
                                <Select
                                    className="cmp-select"
                                    labelId="to-label"
                                    options={HOURS}
                                    value={String(schedule.endHour)}
                                    onChange={(v) => setScheduleState({ ...schedule, endHour: Number(v) })}
                                />
                            </div>
                            <div className="cmp-field">
                                <span id="tz-label" className="cmp-field-label">Time zone</span>
                                <Select
                                    className="cmp-select"
                                    labelId="tz-label"
                                    options={TIMEZONES}
                                    value={schedule.timezone}
                                    onChange={(v) => setScheduleState({ ...schedule, timezone: v })}
                                />
                            </div>
                        </div>
                        {schedule.endHour <= schedule.startHour && (
                            <Note tone="error">The sending window has to end after it starts.</Note>
                        )}
                        <Note tone="info">
                            Sends in the leads&apos; working hours, spaced out like a person would. At this pace the longest list
                            takes about {longestDays} sending {longestDays === 1 ? 'day' : 'days'}.
                        </Note>
                    </div>
                )}

                {step === 'launch' && (
                    <div className="cmp-stack">
                        {launching === null ? (
                            <>
                                <Card padding="sm" tone="muted" className="cmp-brief">
                                    <BriefItem label="Campaigns" wide value={chosen.map((v) => v.name).join('\n')} />
                                    <BriefItem label="Leads" value={`${fmt(totalLeads)} across ${chosen.length} ${chosen.length === 1 ? 'list' : 'lists'}`} />
                                    <BriefItem label="Sender" value={senders.map((s) => s.name).join(', ')} />
                                    <BriefItem
                                        label="Schedule"
                                        value={`${schedule.dailyLimit} requests a day · ${schedule.days.length} days a week · ${String(schedule.startHour).padStart(2, '0')}:00–${String(schedule.endHour).padStart(2, '0')}:00`}
                                    />
                                </Card>
                                <p className="cmp-muted">
                                    Sequence: connection request, then a personalised message once they accept, and a follow-up if
                                    they don&apos;t reply. You can pause any campaign at any time.
                                </p>
                            </>
                        ) : (
                            <div aria-live="polite">
                                <StageList stages={LAUNCH_STAGES} activeIndex={launching} />
                            </div>
                        )}
                    </div>
                )}
            </Card>

            {launching === null && (
                <div className="cmp-wizard-footer">
                    {stepIndex > 0 ? (
                        <Button variant="secondary" onClick={() => go(-1)}>Back</Button>
                    ) : (
                        <span />
                    )}
                    <span className="cmp-muted cmp-wizard-sum">
                        {chosen.length} {chosen.length === 1 ? 'campaign' : 'campaigns'} · {fmt(totalLeads)} leads
                    </span>
                    {step === 'launch' ? (
                        <Button variant="primary" onClick={start}>
                            <Icon name="rocket_launch" size={18} />
                            Launch {chosen.length === 1 ? 'campaign' : `${chosen.length} campaigns`}
                        </Button>
                    ) : (
                        <Button variant="primary" disabled={!canContinue} onClick={() => go(1)}>
                            Continue
                        </Button>
                    )}
                </div>
            )}

            <AddSenderDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </CampaignPage>
    )
}

function BriefItem({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
    return (
        <div className="cmp-brief-item" style={wide ? { gridColumn: '1 / -1' } : undefined}>
            <span className="cmp-field-label">{label}</span>
            <span className="cmp-brief-value">{value}</span>
        </div>
    )
}
