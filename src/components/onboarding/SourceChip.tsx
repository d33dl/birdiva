'use client'

import { Icon } from '@/components/ui/Icon'
import { useOnboarding } from '@/lib/onboarding/store'
import { formatBytes } from '@/lib/onboarding/validate'

export interface SourceChipProps {
    /** `full` adds a link for websites and a "Primary" tag. */
    variant?: 'compact' | 'full'
}

/**
 * What the user handed us — the deck filename or the website. Shown in the
 * onboarding rail (compact) and on the settings page (full).
 */
export function SourceChip({ variant = 'compact' }: SourceChipProps) {
    const source = useOnboarding((s) => s.source)
    if (!source) return null

    const isDeck = source.kind === 'deck'

    return (
        <div className="ui-source" data-variant={variant}>
            <span className="ui-source-icon">
                <Icon name={isDeck ? 'description' : 'language'} size={20} />
            </span>

            <span className="ui-source-body">
                <span className="ui-source-label">{isDeck ? 'Uploaded deck' : 'Website'}</span>
                {isDeck ? (
                    <span className="ui-source-value">
                        {source.filename} · {formatBytes(source.size)}
                    </span>
                ) : variant === 'full' ? (
                    <a
                        className="ui-source-link"
                        href={source.url}
                        target="_blank"
                        rel="noreferrer noopener"
                    >
                        {source.displayHost || source.host}
                        <Icon name="open_in_new" size={14} />
                    </a>
                ) : (
                    <span className="ui-source-value">{source.displayHost || source.host}</span>
                )}
            </span>

            {variant === 'full' && <span className="ui-source-tag">Primary</span>}
        </div>
    )
}
