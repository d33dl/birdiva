/**
 * Funnel instrumentation seam.
 *
 * Events are emitted from one place so a provider (PostHog, Segment, GA4, …) can
 * be wired in `deliver()` without touching feature code. Until then events are
 * buffered in memory and logged in development, so the funnel is at least
 * inspectable from the console.
 */

export type AnalyticsEvent =
    | 'source_submitted'
    | 'signed_in'
    | 'targeting_confirmed'
    | 'generation_started'
    | 'generation_completed'
    | 'report_viewed'
    | 'paywall_viewed'
    | 'checkout_opened'
    | 'plan_selected'
    | 'checkout_completed'
    | 'targeting_edited'
    | 'regeneration_requested'
    | 'supporting_deck_added'
    | 'flow_reset'
    | 'report_comment_added'

export interface TrackedEvent {
    event: AnalyticsEvent
    props?: Record<string, unknown>
    at: number
}

const buffer: TrackedEvent[] = []

/** Replace this body to forward events to a real provider. */
function deliver(entry: TrackedEvent): void {
    if (process.env.NODE_ENV !== 'production') {
         
        console.debug('[analytics]', entry.event, entry.props ?? {})
    }
}

export function track(event: AnalyticsEvent, props?: Record<string, unknown>): void {
    const entry: TrackedEvent = { event, props, at: Date.now() }
    buffer.push(entry)
    try {
        deliver(entry)
    } catch {
        // Instrumentation must never break the flow it measures.
    }
}

/** Everything tracked this session — useful for debugging the funnel. */
export function trackedEvents(): readonly TrackedEvent[] {
    return buffer
}
