'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AccountReport } from '@/components/account-detail/AccountReport'
import { ReportCommentLayer, type CommentMode, type OpenComment } from '@/components/onboarding/ReportCommentLayer'
import { ReportPaywall } from '@/components/onboarding/ReportPaywall'
import { ReportReviewTray } from '@/components/onboarding/ReportReviewTray'
import { Button } from '@/components/ui/Button'
import { Callout } from '@/components/ui/Callout'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Chip'
import { Icon } from '@/components/ui/Icon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StageList } from '@/components/ui/StageList'
import { track } from '@/lib/analytics'
import { numberComments, type CommentAnchor } from '@/lib/onboarding/comments'
import { useOnboarding } from '@/lib/onboarding/store'
import { useCampaigns } from '@/lib/campaigns/store'
import { sourceMaterialChanged, summariseTargeting, targetingChanged } from '@/lib/onboarding/targeting'
import { useFlowGuard } from '@/lib/onboarding/useFlowGuard'
import {
    LOCKED_SECTION_KEYS_FOR,
    REGENERATION_STAGES,
    TOTAL_REGENERATION_MS,
    buildPreviewReport,
    companyNameFrom,
} from '@/lib/mock-data/onboarding'

function relativeTime(at: number): string {
    const seconds = Math.max(0, Math.round((Date.now() - at) / 1000))
    if (seconds < 45) return 'just now'
    const minutes = Math.round(seconds / 60)
    if (minutes < 60) return `${minutes} min ago`
    const hours = Math.round(minutes / 60)
    if (hours < 24) return `${hours} h ago`
    return new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function regenerationStageAt(elapsed: number): number {
    let cumulative = 0
    for (let i = 0; i < REGENERATION_STAGES.length; i++) {
        cumulative += REGENERATION_STAGES[i].duration
        if (elapsed < cumulative) return i
    }
    return REGENERATION_STAGES.length - 1
}

/** Focus an element once React has committed the change that renders it. */
function focusSoon(selector: string) {
    requestAnimationFrame(() => (document.querySelector(selector) as HTMLElement | null)?.focus())
}

export function PreviewContent() {
    const ready = useFlowGuard(['source', 'user', 'generated'])
    const router = useRouter()
    const source = useOnboarding((s) => s.source)
    const unlocked = useOnboarding((s) => s.unlocked)
    const hasLaunched = useCampaigns((s) => s.campaigns.some((c) => c.launchedAt !== null))
    const targeting = useOnboarding((s) => s.targeting)
    const reset = useOnboarding((s) => s.reset)
    const summary = useOnboarding((s) => s.summary)
    const comments = useOnboarding((s) => s.comments)
    const addComment = useOnboarding((s) => s.addComment)
    const updateComment = useOnboarding((s) => s.updateComment)
    const removeComment = useOnboarding((s) => s.removeComment)
    const clearComments = useOnboarding((s) => s.clearComments)
    const reportVersion = useOnboarding((s) => s.reportVersion)
    const lastRegeneration = useOnboarding((s) => s.lastRegeneration)
    const dismissRegenerationNotice = useOnboarding((s) => s.dismissRegenerationNotice)
    const generatedWith = useOnboarding((s) => s.generatedWith)
    const supportingDecks = useOnboarding((s) => s.supportingDecks)
    const generatedWithDecks = useOnboarding((s) => s.generatedWithDecks)
    const generationStartedAt = useOnboarding((s) => s.generationStartedAt)
    const regeneratingCommentIds = useOnboarding((s) => s.regeneratingCommentIds)
    const beginRegeneration = useOnboarding((s) => s.beginRegeneration)
    const markGenerated = useOnboarding((s) => s.markGenerated)

    const [mode, setMode] = useState<CommentMode>('viewing')
    const [open, setOpen] = useState<OpenComment>(null)
    const [draftText, setDraftText] = useState('')
    const [editDirty, setEditDirty] = useState(false)
    const [trayExpanded, setTrayExpanded] = useState(false)
    const [announcement, setAnnouncement] = useState('')
    const [elapsed, setElapsed] = useState(0)
    const finishingRef = useRef(false)

    // Comments are a full-report feature; the gated preview has nothing to comment on.
    const canComment = ready && unlocked
    const numbers = useMemo(() => numberComments(comments), [comments])
    const inputsChanged =
        targetingChanged(targeting, generatedWith) ||
        sourceMaterialChanged(supportingDecks, generatedWithDecks)
    // A regeneration runs in place on this page. It is driven by a persisted start
    // time, so a reload mid-run picks it up rather than losing it.
    const regenerating = ready && generationStartedAt !== null
    // Typed but not yet saved — never thrown away by a stray click.
    const hasUnsaved = (open?.kind === 'draft' && draftText.trim().length > 0) || editDirty

    const announce = useCallback((message: string) => {
        // Clear first so the same message twice is still announced.
        setAnnouncement('')
        requestAnimationFrame(() => setAnnouncement(message))
    }, [])

    const close = useCallback(() => {
        setOpen(null)
        setDraftText('')
        setEditDirty(false)
    }, [])

    /** Return focus somewhere sensible after a bubble closes. */
    const restoreFocus = useCallback((pinId?: string, sectionKey?: string) => {
        if (pinId) return focusSoon(`#comment-pin-${pinId} button`)
        if (sectionKey) return focusSoon(`.report-comment-hit[data-section="${sectionKey}"]`)
        focusSoon('.ui-review-tray-leading button')
    }, [])

    const toggleMode = useCallback(() => {
        if (hasUnsaved) return
        const next: CommentMode = mode === 'commenting' ? 'viewing' : 'commenting'
        setMode(next)
        close()
        setTrayExpanded(false)
        announce(next === 'commenting' ? 'Comment mode on. Click a block to comment.' : 'Comment mode off.')
    }, [hasUnsaved, mode, close, announce])

    // Escape closes a bubble, then leaves comment mode. A composer that handled the
    // key itself marks it defaultPrevented, so one Escape never does two things.
    useEffect(() => {
        if (!canComment) return
        function onKeyDown(event: KeyboardEvent) {
            if (event.key !== 'Escape' || event.defaultPrevented) return
            if (open) {
                if (hasUnsaved) return
                const pinId = open.kind === 'comment' ? open.id : undefined
                const sectionKey = open.kind === 'draft' ? open.anchor.sectionKey : undefined
                close()
                restoreFocus(pinId, mode === 'commenting' ? sectionKey : undefined)
            } else if (mode === 'commenting') {
                setMode('viewing')
                announce('Comment mode off.')
                restoreFocus()
            }
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [canComment, open, mode, hasUnsaved, close, restoreFocus, announce])

    // Clicking away closes a bubble — but never throws away unsaved text.
    useEffect(() => {
        if (!open) return
        function onPointerDown(event: PointerEvent) {
            const target = event.target as HTMLElement
            if (target.closest('.report-comment-anchor, .ui-review-tray')) return
            // In comment mode a click on a block places a pin; the layer handles it.
            if (mode === 'commenting' && target.closest('.report-comment-hit')) return
            if (hasUnsaved) return
            close()
        }
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
    }, [open, mode, hasUnsaved, close])

    // Drive an in-place regeneration to completion, resuming after a reload.
    useEffect(() => {
        if (!regenerating || generationStartedAt === null) return
        finishingRef.current = false

        let id: number | undefined
        function tick() {
            const next = Date.now() - (generationStartedAt as number)
            setElapsed(next)
            if (next >= TOTAL_REGENERATION_MS && !finishingRef.current) {
                finishingRef.current = true
                if (id !== undefined) window.clearInterval(id)
                markGenerated()
                track('generation_completed', { inPlace: true })
                announce(`Regenerated. This is version ${useOnboarding.getState().reportVersion}.`)
                document.querySelector('main')?.scrollTo({ top: 0, behavior: 'smooth' })
                focusSoon('#report-regenerated')
            }
        }
        tick()
        if (!finishingRef.current) id = window.setInterval(tick, 80)
        return () => {
            if (id !== undefined) window.clearInterval(id)
        }
    }, [regenerating, generationStartedAt, markGenerated, announce])

    if (!ready) return null

    const report = buildPreviewReport(source, unlocked, summary, reportVersion)
    const locked = unlocked ? [] : LOCKED_SECTION_KEYS_FOR(report)
    const name = companyNameFrom(source)
    const sourceLabel =
        source?.kind === 'website' ? `Website: ${source.host}` : `Uploaded deck: ${source?.filename ?? ''}`
    const sections = report?.sections.map((s) => ({ key: s.key, title: s.title })) ?? []
    const applying = regeneratingCommentIds?.length ?? 0
    const percent = Math.min(100, Math.round((elapsed / TOTAL_REGENERATION_MS) * 100))

    function placeDraft(anchor: CommentAnchor) {
        // An unsaved draft or edit stays put rather than being replaced.
        if (hasUnsaved) return
        setDraftText('')
        setEditDirty(false)
        setOpen({ kind: 'draft', anchor })
    }

    function openComment(id: string) {
        if (hasUnsaved) return
        setEditDirty(false)
        setDraftText('')
        setOpen({ kind: 'comment', id })
    }

    function jumpTo(id: string) {
        if (hasUnsaved || !comments.some((c) => c.id === id)) return
        openComment(id)
        // The expanded tray would sit on top of the bubble we're about to show.
        setTrayExpanded(false)
        requestAnimationFrame(() =>
            document.getElementById(`comment-pin-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        )
    }

    function deleteComment(id: string, sectionKey: string) {
        removeComment(id)
        if (open?.kind === 'comment' && open.id === id) close()
        announce('Comment deleted.')
        restoreFocus(undefined, mode === 'commenting' ? sectionKey : undefined)
    }

    function regenerate() {
        if (hasUnsaved || regenerating) return
        track('regeneration_requested', { comments: comments.length, inputsChanged, from: 'review_tray' })
        setMode('viewing')
        close()
        setTrayExpanded(false)
        if (!unlocked) {
            router.push('/get-started/checkout')
            return
        }
        // Mock regeneration: rebuild the report in place, no separate page. Jump to
        // the top like a refresh, so the progress card is in view. This waits two
        // frames for the card to render — inserting it shifts the page (scroll
        // anchoring), which would otherwise cancel a scroll requested earlier.
        beginRegeneration()
        requestAnimationFrame(() =>
            requestAnimationFrame(() => document.querySelector('main')?.scrollTo({ top: 0 }))
        )
        announce('Regenerating the report.')
    }

    return (
        <AccountReport
            data={report}
            lockedSections={locked}
            sourceLabel={sourceLabel}
            showBackButton={false}
            showSectionStatus={false}
            stickyNav={unlocked}
            busy={regenerating}
            headerChip={
                <Chip
                    leading={<Icon name="target" size={14} />}
                    trailing={<Icon name="edit" size={14} />}
                    title="Edit target settings"
                    onClick={() => router.push('/get-started/target-settings')}
                >
                    {summariseTargeting(targeting)}
                </Chip>
            }
            paywall={
                unlocked ? undefined : <ReportPaywall companyName={name} lockedCount={locked.length} />
            }
            notice={
                canComment && (regenerating || lastRegeneration) ? (
                    regenerating ? (
                        <Card padding="md" gap={12} className="report-regenerating" aria-live="polite">
                            <div className="report-regenerating-head">
                                <strong>Regenerating — v{reportVersion + 1}</strong>
                                <span>
                                    {applying > 0
                                        ? `Applying your ${applying} ${applying === 1 ? 'comment' : 'comments'}`
                                        : 'Applying your updated settings'}
                                </span>
                            </div>
                            <ProgressBar value={percent} label="Regeneration progress" showValue />
                            <StageList stages={REGENERATION_STAGES} activeIndex={regenerationStageAt(elapsed)} />
                        </Card>
                    ) : lastRegeneration ? (
                        <div id="report-regenerated" tabIndex={-1} className="report-regenerated">
                            <Callout
                                icon="check_circle"
                                title={`Regenerated — this is v${lastRegeneration.version}`}
                                action={
                                    <Button variant="ghost" size="sm" onClick={dismissRegenerationNotice}>
                                        Dismiss
                                    </Button>
                                }
                            >
                                {lastRegeneration.commentCount > 0
                                    ? `Your ${lastRegeneration.commentCount} ${lastRegeneration.commentCount === 1 ? 'comment was' : 'comments were'} applied. Leave more to keep refining.`
                                    : 'Your updated settings were applied.'}
                            </Callout>
                        </div>
                    ) : null
                ) : undefined
            }
            renderSectionLayer={
                canComment && !regenerating
                    ? (section) => (
                          <ReportCommentLayer
                              sectionKey={section.key}
                              sectionTitle={section.title}
                              mode={mode}
                              comments={comments.filter((c) => c.sectionKey === section.key)}
                              numbers={numbers}
                              open={open}
                              onPlace={placeDraft}
                              onOpen={openComment}
                              onClose={() => {
                                  const pinId = open?.kind === 'comment' ? open.id : undefined
                                  close()
                                  restoreFocus(pinId, mode === 'commenting' ? section.key : undefined)
                              }}
                              onPinClose={() => {
                                  if (hasUnsaved) return
                                  const pinId = open?.kind === 'comment' ? open.id : undefined
                                  close()
                                  restoreFocus(pinId)
                              }}
                              onCreate={(anchor, body) => {
                                  const id = addComment(anchor, body)
                                  track('report_comment_added', { section: anchor.sectionKey })
                                  close()
                                  announce(`Comment added to ${section.title}.`)
                                  restoreFocus(id)
                              }}
                              onUpdate={(id, body) => {
                                  updateComment(id, body)
                                  setEditDirty(false)
                                  announce('Comment updated.')
                              }}
                              onDelete={(id) => deleteComment(id, section.key)}
                              onDraftChange={setDraftText}
                              onEditDirtyChange={setEditDirty}
                              relativeTime={relativeTime}
                          />
                      )
                    : undefined
            }
            renderSectionMeta={
                canComment
                    ? (section) => {
                          const count = comments.filter((c) => c.sectionKey === section.key).length
                          return count > 0 ? (
                              <Chip size="sm" tone="accent" leading={<Icon name="chat_bubble" size={12} />}>
                                  {count}
                                  <span className="sr-only">
                                      {count === 1 ? ' pending comment' : ' pending comments'}
                                  </span>
                              </Chip>
                          ) : null
                      }
                    : undefined
            }
            footer={
                canComment ? (
                    <>
                        <ReportReviewTray
                            mode={mode}
                            onToggleMode={toggleMode}
                            comments={comments}
                            numbers={numbers}
                            sections={sections}
                            inputsChanged={inputsChanged}
                            regenerating={regenerating}
                            hasUnsaved={hasUnsaved}
                            expanded={trayExpanded}
                            onToggle={() => setTrayExpanded((v) => !v)}
                            onJump={jumpTo}
                            onUpdate={(id, body) => {
                                updateComment(id, body)
                                announce('Comment updated.')
                            }}
                            onDelete={(id) => {
                                const sectionKey = comments.find((c) => c.id === id)?.sectionKey ?? ''
                                deleteComment(id, sectionKey)
                            }}
                            onEditDirtyChange={setEditDirty}
                            onClearAll={() => {
                                if (hasUnsaved) return
                                clearComments()
                                close()
                                announce('All comments cleared.')
                            }}
                            onRegenerate={regenerate}
                            onOpenSettings={() => router.push('/get-started/target-settings')}
                            relativeTime={relativeTime}
                        />
                        <p className="sr-only" aria-live="polite" aria-atomic="true">
                            {announcement}
                        </p>
                    </>
                ) : undefined
            }
            headerActions={
                <>
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                            reset()
                            router.push('/')
                        }}
                    >
                        <Icon name="refresh" size={16} />
                        Start over
                    </Button>
                    {!unlocked && (
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={() => router.push('/get-started/checkout')}
                        >
                            <Icon name="lock_open" size={16} />
                            Unlock full report
                        </Button>
                    )}
                    {unlocked && (
                        // Every ICP in the report is a campaign waiting to launch.
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={() => router.push(hasLaunched ? '/automation/automation' : '/automation/launch')}
                        >
                            <Icon name={hasLaunched ? 'auto_mode' : 'rocket_launch'} size={16} />
                            {hasLaunched ? 'View campaigns' : 'Launch campaigns'}
                        </Button>
                    )}
                </>
            }
        />
    )
}
