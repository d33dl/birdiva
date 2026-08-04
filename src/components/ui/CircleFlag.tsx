/**
 * CircleFlag — renders a circular country flag from the circle-flags icon set.
 *
 * Flags live in /public/flags/{code}.svg (HatScripts/circle-flags, ISO 3166-1 alpha-2).
 * Common codes: fr, gb, us, de, cz, pl, se, fi, nl, bg, ro, in, eu.
 */

export type FlagSize = 'xs' | 'sm' | 'md' | 'lg'

const SIZE_PX: Record<FlagSize, number> = {
    xs: 14,
    sm: 18,
    md: 24,
    lg: 32,
}

interface CircleFlagProps {
    code: string
    size?: FlagSize
    className?: string
    style?: React.CSSProperties
}

export function CircleFlag({ code, size = 'sm', className, style }: CircleFlagProps) {
    const px = SIZE_PX[size]
    return (
        <img
            src={`/flags/${code.toLowerCase()}.svg`}
            alt={code.toUpperCase()}
            width={px}
            height={px}
            className={className}
            style={{
                width: px,
                height: px,
                borderRadius: '50%',
                flexShrink: 0,
                ...style,
            }}
        />
    )
}

export const COUNTRY_NAMES: Record<string, string> = {
    fr: 'France',
    gb: 'United Kingdom',
    us: 'United States',
    de: 'Germany',
    cz: 'Czech Republic',
    pl: 'Poland',
    se: 'Sweden',
    fi: 'Finland',
    nl: 'Netherlands',
    bg: 'Bulgaria',
    ro: 'Romania',
    in: 'India',
    it: 'Italy',
    at: 'Austria',
    es: 'Spain',
    pt: 'Portugal',
    be: 'Belgium',
    dk: 'Denmark',
    no: 'Norway',
    ch: 'Switzerland',
    ie: 'Ireland',
    lu: 'Luxembourg',
    jp: 'Japan',
    cn: 'China',
    kr: 'South Korea',
    au: 'Australia',
    ca: 'Canada',
    br: 'Brazil',
    mx: 'Mexico',
    sg: 'Singapore',
    eu: 'European Union',
}
