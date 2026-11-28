'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Attachment } from '@/components/ui/Attachment'
import { Button } from '@/components/ui/Button'
import { SourceChip } from '@/components/onboarding/SourceChip'
import { Card } from '@/components/ui/Card'
import { Callout } from '@/components/ui/Callout'
import { CheckPill } from '@/components/ui/CheckPill'
import { CircleFlag, COUNTRY_NAMES } from '@/components/ui/CircleFlag'
import { Dropzone } from '@/components/ui/Dropzone'
import { Icon } from '@/components/ui/Icon'
import { Note } from '@/components/ui/Note'
import { StickySectionNav, useSectionNav } from '@/components/ui/StickySectionNav'
import { TagSelect } from '@/components/ui/TagSelect'
import { Textarea } from '@/components/ui/Textarea'
import { track } from '@/lib/analytics'
import { useOnboarding } from '@/lib/onboarding/store'
import { useFlowGuard } from '@/lib/onboarding/useFlowGuard'
import {
    ACCEPTED_DECK_ACCEPT_ATTR,
    formatBytes,
    validateDeck,
} from '@/lib/onboarding/validate'
import {
    DEFAULT_TARGETING,
    DEPARTMENTS,
    REGIONS,
    SEGMENTS,
    SIZE_BANDS,
    effectiveCountries,
    sourceMaterialChanged,
    targetingChanged,
    targetingIssues,
    segmentsFromBrief,
    type TargetSettings,
} from '@/lib/onboarding/targeting'
import { suggestedPositioning } from '@/lib/mock-data/onboarding'

const MAX_FIELD = 600

/** Blocks on this page, in order — drives the section nav. */
const SETTINGS_SECTIONS = [
    { key: 'source', label: 'Source material' },
    { key: 'industries', label: 'Industries' },
    { key: 'departments', label: 'Departments' },
    { key: 'size', label: 'Company size' },
    { key: 'location', label: 'Location' },
    { key: 'positioning', label: 'Positioning' },
]

export function TargetSettingsContent() {
    const ready = useFlowGuard(['source', 'user', 'generated'])
    const router = useRouter()
    const source = useOnboarding((s) => s.source)
    const prompt = useOnboarding((s) => s.prompt)
    const targeting = useOnboarding((s) => s.targeting)
    const setTargeting = useOnboarding((s) => s.setTargeting)
    const supportingDecks = useOnboarding((s) => s.supportingDecks)
    const addSupportingDeck = useOnboarding((s) => s.addSupportingDeck)
    const removeSupportingDeck = useOnboarding((s) => s.removeSupportingDeck)
    const generatedWith = useOnboarding((s) => s.generatedWith)
    const generatedWithDecks = useOnboarding((s) => s.generatedWithDecks)
    const unlocked = useOnboarding((s) => s.unlocked)
    const beginRegeneration = useOnboarding((s) => s.beginRegeneration)

    const [deckError, setDeckError] = useState<string | null>(null)
    const [deckNotice, setDeckNotice] = useState<string | null>(null)
    const { activeKey, scrolled, setSectionRef, scrollToSection, scrollToTop } = useSectionNav(
        SETTINGS_SECTIONS.map((s) => s.key)
    )

    if (!ready) return null

    const targetingIsStale = targetingChanged(targeting, generatedWith)
    const materialIsStale = sourceMaterialChanged(supportingDecks, generatedWithDecks)
    const stale = targetingIsStale || materialIsStale
    const issues = targetingIssues(targeting)
    const canRegenerate = stale && issues.length === 0

    const regenerateHint =
        issues.length > 0
            ? issues.map((i) => i.message).join(' ')
            : !stale
              ? 'Change a setting to regenerate'
              : unlocked
                ? 'Rebuild the report from these settings'
                : 'Subscribe to regenerate your GTM'

    const staleHeadline =
        targetingIsStale && materialIsStale
            ? 'Your inputs changed.'
            : materialIsStale
              ? 'Your source material changed.'
              : 'Your targeting changed.'

    function update(patch: Partial<TargetSettings>) {
        setTargeting({ ...targeting, ...patch })
    }

    function toggle(key: 'sizeBands' | 'regions', value: string) {
        const current = targeting[key]
        update({
            [key]: current.includes(value)
                ? current.filter((v) => v !== value)
                : [...current, value],
        })
    }

    /** Restore everything we originally proposed for this run. */
    function resetToSuggested() {
        const detected = segmentsFromBrief(prompt)
        setTargeting({
            ...DEFAULT_TARGETING,
            industries: detected.length > 0 ? detected : DEFAULT_TARGETING.industries,
            ...suggestedPositioning(source),
        })
        track('targeting_edited', { action: 'reset_to_suggested' })
    }

    const suggested = { ...DEFAULT_TARGETING, ...suggestedPositioning(source) }
    const isSuggested =
        !targetingChanged(targeting, {
            ...suggested,
            industries: segmentsFromBrief(prompt).length
                ? segmentsFromBrief(prompt)
                : suggested.industries,
        })

    function handleRegenerate() {
        if (issues.length > 0) return
        track('regeneration_requested', { unlocked, from: 'target_settings' })
        if (!unlocked) {
            router.push('/get-started/checkout')
            return
        }
        // Regenerations run in place on the report — start one and go watch it.
        beginRegeneration()
        router.push('/get-started/preview')
    }

    function handleDecks(files: File[]) {
        const added: string[] = []
        const skipped: string[] = []
        let firstError: string | null = null

        for (const file of files) {
            const result = validateDeck(file)
            if (!result.ok) {
                firstError ??= result.error
                continue
            }
            const isPrimary =
                source?.kind === 'deck' && source.filename === result.value.filename
            const already =
                isPrimary ||
                supportingDecks.some((d) => d.filename === result.value.filename) ||
                added.includes(result.value.filename)
            if (already) {
                skipped.push(result.value.filename)
                continue
            }
            addSupportingDeck(result.value)
            added.push(result.value.filename)
        }

        setDeckError(firstError)
        setDeckNotice(
            skipped.length > 0
                ? `${skipped.join(', ')} ${skipped.length === 1 ? 'is' : 'are'} already attached.`
                : null
        )
        
        if (added.length > 0) track('supporting_deck_added', { count: added.length })
    }

    // Countries covered by a selected location can't be added separately.
    const regionCountries = new Set(
        targeting.regions.flatMap((id) => REGIONS.find((r) => r.id === id)?.countries ?? [])
    )
    const countryOptions = Object.entries(COUNTRY_NAMES)
        .filter(([code]) => code !== 'eu' && !regionCountries.has(code))
        .map(([value, label]) => ({
            value,
            label,
            leading: <CircleFlag code={value} size="xs" />,
        }))
        .sort((a, b) => a.label.localeCompare(b.label))

    return (
        <div className="target-settings">
            <StickySectionNav
                visible={scrolled}
                sections={SETTINGS_SECTIONS}
                activeKey={activeKey}
                onSelect={scrollToSection}
                onScrollTop={scrollToTop}
                leading={<span className="ui-sticky-nav-title">Target settings</span>}
                actions={
                    <Button
                        variant="primary"
                        size="sm"
                        disabled={!canRegenerate}
                        title={regenerateHint}
                        onClick={handleRegenerate}
                    >
                        <Icon name={unlocked ? 'auto_mode' : 'lock'} size={16} />
                        Regenerate GTM
                    </Button>
                }
            />

            <header className="target-settings-head">
                <div>
                    {unlocked && (
                        <p className="target-settings-eyebrow">
                            <Icon name="check_circle" size={18} />
                            <span>Welcome to Birdiva Pro</span>
                        </p>
                    )}
                    <h1 className="target-settings-title">Tailor your go-to-market strategy</h1>
                    <p className="target-settings-subtitle">
                        We&apos;ve got you started. Check the target info and product description, and
                        update as needed.
                    </p>
                </div>
                <div className="target-settings-actions">
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => router.push('/get-started/preview')}
                    >
                        <Icon name="arrow_back" size={16} />
                        Back to report
                    </Button>
                    <Button
                        variant="primary"
                        size="sm"
                        disabled={!canRegenerate}
                        title={regenerateHint}
                        onClick={handleRegenerate}
                    >
                        <Icon name={unlocked ? 'auto_mode' : 'lock'} size={16} />
                        Regenerate GTM
                    </Button>
                </div>
            </header>

            {issues.length > 0 && (
                <Callout tone="warning" title="This targeting is too broad to generate from.">
                    {issues.map((i) => i.message).join(' ')}
                </Callout>
            )}

            {stale && issues.length === 0 && (
                <Callout title={staleHeadline}>
                    {unlocked
                        ? 'The current report was built on the previous inputs. Regenerate to rebuild it with what\u2019s here now.'
                        : 'Regenerating the GTM is part of a paid plan \u2014 pick a package to rebuild the report.'}
                </Callout>
            )}

            {/* ── Source material ── */}
            <Card id="settings-source" ref={setSectionRef('source')} padding="lg" gap={12}>
                <h2 className="target-settings-section">
                    <Icon name="folder_open" size={18} />
                    <span>Source material</span>
                </h2>
                <p className="target-settings-hint">
                    What we read to build this GTM. Add more material and regenerate to fold it in.
                </p>

                <SourceChip variant="full" />

                <div className="target-settings-sub">
                    <span className="target-settings-sub-label">Supporting decks</span>

                    {supportingDecks.length > 0 && (
                        <div className="target-settings-decks">
                            {supportingDecks.map((deck) => (
                                <Attachment
                                    key={deck.filename}
                                    filename={`${deck.filename} · ${formatBytes(deck.size)}`}
                                    onRemove={() => removeSupportingDeck(deck.filename)}
                                />
                            ))}
                        </div>
                    )}

                    <Dropzone
                        accept={ACCEPTED_DECK_ACCEPT_ATTR}
                        multiple
                        onFiles={handleDecks}
                        icon="note_add"
                        title={
                            <>
                                Drag &amp; drop a supporting deck, or <u>browse</u>
                            </>
                        }
                        hint="Case studies, product one-pagers, pricing — PDF, PPT, PPTX or Keynote"
                    />

                    {deckError && (
                        <Note tone="error" live>
                            {deckError}
                        </Note>
                    )}

                    {deckNotice && (
                        <Note tone="info" live>
                            {deckNotice}
                        </Note>
                    )}
                </div>
            </Card>

            {/* ── Industries ── */}
            <Card id="settings-industries" ref={setSectionRef('industries')} padding="lg" gap={10}>
                <h2 className="target-settings-section">
                    <Icon name="category" size={18} />
                    <span>Industries to target</span>
                </h2>
                <p className="target-settings-hint">
                    {SEGMENTS.length} industries, matching the LinkedIn Sales Navigator taxonomy.
                    Fewer, sharper industries score better.
                </p>
                <TagSelect
                    options={SEGMENTS.map((s) => ({ value: s, label: s }))}
                    value={targeting.industries}
                    onChange={(industries) => update({ industries })}
                    placeholder="Add more industries"
                    label="Add more industries"
                    emptyLabel="No industries selected — add at least one."
                />
            </Card>

            {/* ── Departments ── */}
            <Card id="settings-departments" ref={setSectionRef('departments')} padding="lg" gap={10}>
                <h2 className="target-settings-section">
                    <Icon name="groups" size={18} />
                    <span>Departments</span>
                </h2>
                <p className="target-settings-hint">
                    The functions we should reach inside each account.
                </p>
                <TagSelect
                    options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
                    value={targeting.departments}
                    onChange={(departments) => update({ departments })}
                    placeholder="Add more departments"
                    label="Add more departments"
                    emptyLabel="No departments selected — add at least one."
                />
            </Card>

            {/* ── Company size ── */}
            <Card id="settings-size" ref={setSectionRef('size')} padding="lg" gap={10}>
                <h2 className="target-settings-section">
                    <Icon name="apartment" size={18} />
                    <span>Company size</span>
                </h2>
                <p className="target-settings-hint">
                    Select the preferred size of companies you&apos;re targeting.
                </p>
                <div className="ui-checkpill-group">
                    {SIZE_BANDS.map((band) => (
                        <CheckPill
                            key={band.id}
                            label={band.label}
                            ariaLabel={`${band.label} employees`}
                            checked={targeting.sizeBands.includes(band.id)}
                            onChange={() => toggle('sizeBands', band.id)}
                        />
                    ))}
                </div>
            </Card>

            {/* ── Targeted location ── */}
            <Card id="settings-location" ref={setSectionRef('location')} padding="lg" gap={10}>
                <h2 className="target-settings-section">
                    <Icon name="public" size={18} />
                    <span>Targeted location</span>
                </h2>
                <p className="target-settings-hint">
                    The geographic location of the companies you want to reach.
                </p>
                <div className="ui-checkpill-group">
                    {REGIONS.map((region) => (
                        <CheckPill
                            key={region.id}
                            label={region.label}
                            checked={targeting.regions.includes(region.id)}
                            onChange={() => toggle('regions', region.id)}
                        />
                    ))}
                </div>

                <div className="target-settings-sub">
                    <span className="target-settings-sub-label">Specific countries</span>
                    <TagSelect
                        options={countryOptions}
                        value={targeting.countries}
                        onChange={(countries) => update({ countries })}
                        placeholder="Add a country"
                        label="Add a country"
                        emptyLabel="No countries beyond the selected locations."
                    />
                    <Note tone="success">
                        {effectiveCountries(targeting).length} countries in scope across{' '}
                        {targeting.regions.length || 'no'}{' '}
                        {targeting.regions.length === 1 ? 'location' : 'locations'}
                    </Note>
                </div>
            </Card>

            {/* ── Positioning ── */}
            <Card id="settings-positioning" ref={setSectionRef('positioning')} padding="lg" gap={20}>
                <div>
                    <h2 className="target-settings-section">
                        <Icon name="campaign" size={18} />
                        <span>Your positioning</span>
                    </h2>
                    <p className="target-settings-hint">
                        What we lead with when we write to these accounts.
                    </p>
                </div>

                <Textarea
                    id="targeting-problem"
                    label="What specific problem can you solve for the person you're reaching out to?"
                    value={targeting.problem}
                    maxLength={MAX_FIELD}
                    showCount
                    rows={3}
                    placeholder="e.g. disparate data in siloed ERP, claims and CRM systems; inaccurate reporting"
                    onChange={(e) => update({ problem: e.target.value })}
                />

                <Textarea
                    id="targeting-solution"
                    label="Which solution are you providing for the problems described above?"
                    value={targeting.solution}
                    maxLength={MAX_FIELD}
                    showCount
                    rows={3}
                    placeholder="e.g. unified cloud data platform with custom ETL connectors; validated data quality"
                    onChange={(e) => update({ solution: e.target.value })}
                />

                <Textarea
                    id="targeting-signals"
                    label="What market signals indicate a need for your solution?"
                    value={targeting.signals}
                    maxLength={MAX_FIELD}
                    showCount
                    rows={3}
                    placeholder="e.g. increased demand for real-time insight; legacy system limits; cloud adoption"
                    onChange={(e) => update({ signals: e.target.value })}
                />

                <div className="target-settings-footer">
                    <Button
                        variant="tertiary"
                        disabled={isSuggested}
                        onClick={resetToSuggested}
                        title={
                            isSuggested
                                ? 'These are already the suggested settings'
                                : 'Restore everything we suggested for this run'
                        }
                    >
                        Reset to suggested
                    </Button>
                </div>
            </Card>
        </div>
    )
}
