interface IconProps {
    name: string
    size?: number
    filled?: boolean
    className?: string
    /**
     * Name to announce when the icon carries meaning on its own. Omit for
     * decorative icons — the ligature text ("chat_bubble") is then hidden from
     * assistive tech instead of leaking into the surrounding control's name.
     */
    label?: string
}

/**
 * Google Material Symbols Rounded icon.
 * Full icon list: https://fonts.google.com/icons
 */
export function Icon({ name, size = 20, filled = true, className = '', label }: IconProps) {
    return (
        <span
            className={['material-symbols-rounded select-none', className].join(' ')}
            aria-hidden={label ? undefined : true}
            role={label ? 'img' : undefined}
            aria-label={label}
            style={{
                fontSize: size,
                fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' ${size}`,
                lineHeight: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {name}
        </span>
    )
}
