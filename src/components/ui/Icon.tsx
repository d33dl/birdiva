interface IconProps {
    name: string
    size?: number
    filled?: boolean
    className?: string
}

/**
 * Google Material Symbols Rounded icon.
 * Full icon list: https://fonts.google.com/icons
 */
export function Icon({ name, size = 20, filled = true, className = '' }: IconProps) {
    return (
        <span
            className={['material-symbols-rounded select-none', className].join(' ')}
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
