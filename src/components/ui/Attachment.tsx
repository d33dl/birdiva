import { Icon } from './Icon'

// Figma node 1375:847 — Attachment chip
// Shared: flex gap-4 items-center justify-center min-h-36 py-4 rounded-24 (pill)
// Default:       bg-#f4f2ff px-12
// Default+focus: bg-#f4f2ff border-4 border-rgba(123,97,255,0.5) px-12
// Hover-Pressed: bg-#c7bfe9 px-12
// Disabled:      bg-#f4f2ff opacity-50 pl-12 pr-8
// Label: Google Sans Flex Regular 13px/20px #2e2a41
// Trailing icon: delete_forever 20px

export type AttachmentState = 'default' | 'hover' | 'disabled'

interface AttachmentProps {
    filename?: string
    state?: AttachmentState
    focus?: boolean
    onRemove?: () => void
    className?: string
}

export function Attachment({
    filename = 'filename.pdf',
    state = 'default',
    focus = false,
    onRemove,
    className = '',
}: AttachmentProps) {
    const base: React.CSSProperties = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        minHeight: 36,
        paddingTop: 4,
        paddingBottom: 4,
        borderRadius: 24,
        fontFamily: '"Google Sans Flex", sans-serif',
        backgroundColor: state === 'hover' ? '#c7bfe9' : '#f4f2ff',
        paddingLeft: 12,
        paddingRight: state === 'disabled' ? 8 : 12,
        opacity: state === 'disabled' ? 0.5 : 1,
        border: focus ? '4px solid rgba(123,97,255,0.5)' : 'none',
        cursor: state === 'disabled' ? 'default' : 'default',
    }

    return (
        <div style={base} className={className}>
            <span
                style={{
                    fontSize: 'var(--text-caption-lg-size)',
                    fontWeight: 'var(--text-caption-lg-weight)',
                    lineHeight: 'var(--text-caption-lg-lh)',
                    color: '#2e2a41',
                    whiteSpace: 'nowrap',
                }}
            >
                {filename}
            </span>
            <button
                type="button"
                onClick={state === 'disabled' ? undefined : onRemove}
                disabled={state === 'disabled'}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 20,
                    height: 20,
                    padding: 0,
                    background: 'none',
                    border: 'none',
                    cursor: state === 'disabled' ? 'default' : 'pointer',
                    flexShrink: 0,
                    color: '#2e2a41',
                }}
                aria-label={`Remove ${filename}`}
            >
                <Icon name="delete_forever" size={20} />
            </button>
        </div>
    )
}
