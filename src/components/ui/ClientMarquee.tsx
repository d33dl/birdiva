import { CLIENT_LOGOS, type ClientLogo } from '@/lib/clients'

export type MarqueeSize = 'md' | 'sm'

export interface ClientMarqueeProps {
    /** Defaults to the full client list. */
    clients?: ClientLogo[]
    size?: MarqueeSize
    /** Seconds for one full loop. Lower is faster. */
    duration?: number
    /** Fades the left and right edges — use over solid backgrounds. */
    fade?: boolean
    label?: string
    className?: string
}

/**
 * Continuously scrolling strip of client logos. The list is rendered twice so the
 * animation loops seamlessly at -50%.
 */
export function ClientMarquee({
    clients = CLIENT_LOGOS,
    size = 'md',
    duration = 48,
    fade = false,
    label,
    className = '',
}: ClientMarqueeProps) {
    return (
        <div className={`ui-marquee ui-marquee--${size} ${className}`} data-fade={fade}>
            {label && <span className="ui-marquee-label">{label}</span>}
            <div className="ui-marquee-track">
                <div
                    className="ui-marquee-row"
                    style={{ animationDuration: `${duration}s` }}
                >
                    {[...clients, ...clients].map((client, i) => (
                        <span key={`${client.name}-${i}`} className="ui-marquee-item">
                            {client.logo ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img src={client.logo} alt={client.name} className="ui-marquee-logo" />
                            ) : (
                                client.name
                            )}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}
