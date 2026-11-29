import { type ReactNode } from 'react'
import { Avatar } from './Avatar'

export type MessageType = 'received' | 'sent'

interface MessageBubbleProps {
    type?: MessageType
    children: ReactNode
    className?: string
    /** Size to the text (up to 75% of the row) instead of the fixed chat widths. */
    fluid?: boolean
}

export function MessageBubble({ type = 'received', children, className = '', fluid = false }: MessageBubbleProps) {
    if (type === 'sent') {
        return (
            <div
                className={['flex flex-col justify-center p-[16px] rounded-[8px]', className].join(' ')}
                style={{ backgroundColor: '#2e2a41', ...(fluid ? { maxWidth: '75%' } : { width: 178 }) }}
            >
                <p
                    className="w-full"
                    style={{ color: '#ffffff', fontFamily: '"Google Sans Flex", sans-serif', fontSize: 'var(--text-body-default-size)', fontWeight: 'var(--text-body-default-weight)', lineHeight: 'var(--text-body-default-lh)' }}
                >
                    {children}
                </p>
            </div>
        )
    }

    return (
        <div
            className={['flex flex-col justify-center p-[16px] rounded-[8px] items-start', className].join(' ')}
            style={{ backgroundColor: '#ffffff', ...(fluid ? { maxWidth: '75%' } : { width: 614, maxWidth: 614 }) }}
        >
            <p
                className="w-full"
                style={{ color: '#2e2a41', fontFamily: '"Google Sans Flex", sans-serif', fontSize: 'var(--text-body-default-size)', fontWeight: 'var(--text-body-default-weight)', lineHeight: 'var(--text-body-default-lh)' }}
            >
                {children}
            </p>
        </div>
    )
}

interface ChatMessageProps {
    type?: MessageType
    avatarSrc?: string
    avatarInitials?: string
    avatarType?: 'birdiva' | 'client'
    children: ReactNode
    className?: string
    /** See MessageBubble `fluid`. */
    fluid?: boolean
}

export function ChatMessage({
    type = 'received',
    avatarSrc,
    avatarInitials,
    avatarType,
    children,
    className = '',
    fluid = false,
}: ChatMessageProps) {
    const isSent = type === 'sent'

    const avatar = (avatarType || avatarInitials || avatarSrc) ? (
        <Avatar
            type={avatarType ?? (isSent ? 'client' : 'birdiva')}
            src={avatarSrc}
            initials={avatarInitials}
            size="sm"
            className="shrink-0"
        />
    ) : null

    return (
        <div
            className={['flex gap-[12px] items-start w-full', className].join(' ')}
            // received: pr-40 to leave space; sent: row-reverse + pl-40
            style={{
                flexDirection: isSent ? 'row-reverse' : 'row',
                paddingRight: isSent ? 0 : 40,
                paddingLeft: isSent ? 40 : 0,
            }}
        >
            {avatar}
            <MessageBubble type={type} fluid={fluid}>{children}</MessageBubble>
        </div>
    )
}
