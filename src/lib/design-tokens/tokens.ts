/**
 * Design tokens extracted from Figma (file: tier 1 components).
 * Source: Figma MCP — get_variable_defs on root page 0:1.
 *
 * Auto-generated structure — update by calling POST /api/figma/sync
 */

// ─── Raw Figma Variables ───────────────────────────────────────────────────────
// Exact key→value pairs as returned by get_variable_defs

export const rawFigmaTokens: Record<string, string> = {
    // Base colors
    'base-colors/primary': '#7b61ff',
    'base-colors/primary-10': '#fbfaff',
    'base-colors/white': '#ffffff',

    // Background
    'ui-colors/background/primary': '#fbfaff',
    'ui-colors/background/secondary': '#ffffff',

    // Text
    'ui-colors/text/primary': '#2e2a41',
    'ui-colors/text/placeholder': '#7e7c8b',
    'ui-colors/text/inverted': '#ffffff',
    'ui-colors/text/link': '#7b61ff',
    'ui-colors/text/link-visited': '#7bacc8',

    // Border
    'ui-colors/border/primary': '#c7bfe9',
    'ui-colors/border/secondary': '#e9e5ff',
    'ui-colors/border/focus': '#7b61ff',
    'ui-colors/border/success': '#41dbb6',

    // Icon
    'ui-colors/icon/primary': '#7b61ff',
    'ui-colors/icon/warning': '#ffce6f',
    'ui-colors/icon/error': '#ff6f9a',
    'ui-colors/icon/success': '#41dbb6',
    'ui-colors/icon/disabled': '#7e7c8b',
    'ui-colors/icon/dark': '#2e2a41',
    'ui-colors/icon/inverted': '#ffffff',
    'ui-colors/icon/visited': '#7bacc8',

    // Button
    'ui-colors/button/primary': '#7b61ff',
    'ui-colors/button/primary-hover': '#6146e8',
    'ui-colors/button/secondary': '#e9e5ff',
    'ui-colors/button/secondary-hover': '#c7bfe9',
    'ui-colors/button/tertiary': '#f4f2ff',
    'ui-colors/button/tertiary-hover': '#c7bfe9',
    'ui-colors/button/disabled': '#7b61ff80',
    'ui-colors/button/success': '#41dbb6',
    'ui-colors/button/success-10': '#41dbb61a',
    'ui-colors/button/inverted': '#ffffff',
    'ui-colors/button/inverted-hover': '#fbfaff',

    // Spacing (values in px)
    'spacing/xxs': '2',
    'spacing/xs': '4',
    'spacing/s': '8',
    'spacing/m': '12',
    'spacing/l': '16',
    'spacing/xl': '20',
    'spacing/xxl': '24',
    'spacing/xxxl': '32',

    // Elevation / Shadows
    'elevation/small': 'Effect(type: DROP_SHADOW, color: #0000001F, offset: (0, 4), radius: 12, spread: 0)',
    'elevation/colored': 'Effect(type: DROP_SHADOW, color: #2E1E7E1F, offset: (0, 16), radius: 28, spread: 0)',

    // Typography — node 1417:538
    'headings/h1': 'Font(family: "Google Sans Flex", style: Medium, size: 38, weight: 500, lineHeight: 100, letterSpacing: 0)',
    'headings/h2': 'Font(family: "Google Sans Flex", style: Medium, size: 32, weight: 500, lineHeight: 40, letterSpacing: 0)',
    'headings/h3': 'Font(family: "Google Sans Flex", style: Medium, size: 26, weight: 500, lineHeight: 32, letterSpacing: 0)',
    'headings/h4': 'Font(family: "Google Sans Flex", style: Bold, size: 22, weight: 700, lineHeight: 30, letterSpacing: 0)',
    'headings/h5': 'Font(family: "Google Sans Flex", style: Bold, size: 18, weight: 700, lineHeight: 100, letterSpacing: 0)',
    'body/headline': 'Font(family: "Google Sans Flex", style: Regular, size: 18, weight: 400, lineHeight: 26, letterSpacing: 0)',
    'body/default': 'Font(family: "Google Sans Flex", style: Regular, size: 15, weight: 400, lineHeight: 22, letterSpacing: 0)',
    'body/selected': 'Font(family: "Google Sans Flex", style: Medium, size: 15, weight: 500, lineHeight: 22, letterSpacing: 0)',
    'body/accent': 'Font(family: "Google Sans Flex", style: Bold, size: 15, weight: 700, lineHeight: 22, letterSpacing: 0)',
    'body/content': 'Font(family: "Google Sans Flex", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0)',
    'button/md': 'Font(family: "Google Sans Flex", style: Medium, size: 15, weight: 500, lineHeight: 20, letterSpacing: 0)',
    'button/sm': 'Font(family: "Google Sans Flex", style: Medium, size: 14, weight: 500, lineHeight: 19, letterSpacing: 0)',
    'captions/lg': 'Font(family: "Google Sans Flex", style: Regular, size: 13, weight: 400, lineHeight: 20, letterSpacing: 0)',
    'captions/md': 'Font(family: "Google Sans Flex", style: Regular, size: 12, weight: 400, lineHeight: 16, letterSpacing: 0)',
    'captions/sm': 'Font(family: "Google Sans Flex", style: Regular, size: 11, weight: 400, lineHeight: 100, letterSpacing: 0)',
}

// ─── Structured Tokens ─────────────────────────────────────────────────────────

export const tokens = {
    colors: {
        brand: '#7b61ff',
        brandLight: '#fbfaff',
        white: '#ffffff',
        dark: '#2e2a41',

        bg: {
            primary: '#fbfaff',
            secondary: '#ffffff',
        },

        text: {
            primary: '#2e2a41',
            placeholder: '#7e7c8b',
            inverted: '#ffffff',
            link: '#7b61ff',
            linkVisited: '#7bacc8',
        },

        border: {
            primary: '#c7bfe9',
            secondary: '#e9e5ff',
            focus: '#7b61ff',
            success: '#41dbb6',
        },

        icon: {
            primary: '#7b61ff',
            warning: '#ffce6f',
            error: '#ff6f9a',
            success: '#41dbb6',
            disabled: '#7e7c8b',
            dark: '#2e2a41',
            inverted: '#ffffff',
            visited: '#7bacc8',
        },

        btn: {
            primary: '#7b61ff',
            primaryHover: '#6146e8',
            secondary: '#e9e5ff',
            secondaryHover: '#c7bfe9',
            tertiary: '#f4f2ff',
            tertiaryHover: '#c7bfe9',
            disabled: '#7b61ff80',
            success: '#41dbb6',
            success10: '#41dbb61a',
            inverted: '#ffffff',
            invertedHover: '#fbfaff',
        },
    },

    spacing: {
        xxs: '2px',
        xs: '4px',
        s: '8px',
        m: '12px',
        l: '16px',
        xl: '20px',
        xxl: '24px',
        xxxl: '32px',
    },

    shadows: {
        sm: '0 4px 12px 0 #0000001f',
        colored: '0 16px 28px 0 #2e1e7e1f',
    },

    typography: {
        fontFamily: '"Google Sans Flex", sans-serif',
        headings: {
            h1: { size: '38px', weight: '500', lineHeight: '1' },
            h2: { size: '32px', weight: '500', lineHeight: '40px' },
            h3: { size: '26px', weight: '500', lineHeight: '32px' },
            h4: { size: '22px', weight: '700', lineHeight: '30px' },
            h5: { size: '18px', weight: '700', lineHeight: '1' },
        },
        body: {
            headline: { size: '18px', weight: '400', lineHeight: '26px' },
            default:  { size: '15px', weight: '400', lineHeight: '22px' },
            selected: { size: '15px', weight: '500', lineHeight: '22px' },
            accent:   { size: '15px', weight: '700', lineHeight: '22px' },
            content:  { size: '14px', weight: '400', lineHeight: '20px' },
        },
        button: {
            md: { size: '15px', weight: '500', lineHeight: '20px' },
            sm: { size: '14px', weight: '500', lineHeight: '19px' },
        },
        captions: {
            lg: { size: '13px', weight: '400', lineHeight: '20px' },
            md: { size: '12px', weight: '400', lineHeight: '16px' },
            sm: { size: '11px', weight: '400', lineHeight: '1' },
        },
        badge: { size: '11px', weight: '600', lineHeight: '1', style: 'italic' },
    },
} as const

export type Tokens = typeof tokens
