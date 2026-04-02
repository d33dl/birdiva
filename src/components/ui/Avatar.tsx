interface AvatarProps {
    type?: 'birdiva' | 'client' | 'company' | 'no-picture'
    src?: string
    alt?: string
    initials?: string
    size?: 'sm' | 'md'
    className?: string
}

const sizeMap = { sm: 32, md: 40 }

export function Avatar({ type = 'no-picture', src, alt = '', initials, size = 'sm', className = '' }: AvatarProps) {
    const px = sizeMap[size]
    const textSize = px * 0.34

    if (type === 'birdiva') {
        return (
            <span
                className={['inline-flex items-center justify-center rounded-full shrink-0 font-medium', className].join(' ')}
                style={{ width: px, height: px, backgroundColor: '#7b61ff', color: '#ffffff', fontSize: textSize }}
                aria-label="Birdiva"
            >
                bd
            </span>
        )
    }

    if (src) {
        return (
            <img
                src={src}
                alt={alt}
                className={['object-cover shrink-0', type === 'company' ? 'rounded-[8px]' : 'rounded-full', className].join(' ')}
                style={{ width: px, height: px }}
            />
        )
    }

    if (initials) {
        return (
            <span
                className={['inline-flex items-center justify-center rounded-full shrink-0 font-medium', className].join(' ')}
                style={{ width: px, height: px, backgroundColor: '#7b61ff', color: '#ffffff', fontSize: textSize }}
                aria-label={alt || initials}
            >
                {initials}
            </span>
        )
    }

    // no-picture fallback
    return (
        <span
            className={[
                'inline-flex items-center justify-center shrink-0',
                type === 'company' ? 'rounded-[8px]' : 'rounded-full',
                className,
            ].join(' ')}
            style={{ width: px, height: px, backgroundColor: type === 'company' ? '#7b61ff' : '#3d3a4e', color: '#ffffff' }}
            aria-label={alt || 'No picture'}
        >
            <span
                className="material-symbols-rounded"
                style={{
                    fontSize: px * 0.5,
                    fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 20",
                    lineHeight: 1,
                }}
            >
                {type === 'company' ? 'work' : 'person'}
            </span>
        </span>
    )
}
