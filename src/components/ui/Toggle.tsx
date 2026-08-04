import { useState, type InputHTMLAttributes } from 'react'

type ToggleSize = 'lg' | 'md'

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
    label?: string
    size?: ToggleSize
}

// Figma specs:
// Large:  track 48px wide, thumb 20px, paddingX off=4 on=24, paddingY=--spacing-xs (4px)
// Medium: track 36px wide, thumb 16px, paddingX off=4 on=16, paddingY=--spacing-xs (4px)
// Thumb: white fill + 2px colored ring + drop shadow
// ON:  border #41dbb6, bg rgba(65,219,182,0.1)
// OFF: border #c7bfe9, bg #ffffff

const SIZE = {
    lg: { trackW: 48, thumb: 20, paddingOff: 4, paddingOn: 24 },
    md: { trackW: 36, thumb: 16, paddingOff: 4, paddingOn: 16 },
}

export function Toggle({
    label,
    disabled,
    checked: controlledChecked,
    defaultChecked,
    onChange,
    size = 'lg',
    className = '',
    ...props
}: ToggleProps) {
    const isControlled = controlledChecked !== undefined
    const [internalChecked, setInternalChecked] = useState(defaultChecked ?? false)
    const checked = isControlled ? controlledChecked : internalChecked
    const s = SIZE[size]

    return (
        <label
            className={[
                'inline-flex items-center gap-2 select-none',
                disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
                className,
            ].join(' ')}
        >
            {/* Track — flex container; padding shifts thumb left/right */}
            <span
                style={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    flexShrink: 0,
                    width: s.trackW,
                    borderRadius: 32,
                    border: `1px solid ${checked ? '#41dbb6' : '#c7bfe9'}`,
                    backgroundColor: checked ? 'rgba(65,219,182,0.1)' : '#ffffff',
                    boxSizing: 'border-box',
                    paddingTop: 'var(--spacing-xs)',
                    paddingBottom: 'var(--spacing-xs)',
                    paddingLeft: checked ? s.paddingOn : s.paddingOff,
                    paddingRight: checked ? s.paddingOff : s.paddingOn,
                    transition: 'background-color 200ms, border-color 200ms, padding 200ms',
                }}
            >
                <input
                    {...props}
                    type="checkbox"
                    role="switch"
                    disabled={disabled}
                    checked={isControlled ? controlledChecked : internalChecked}
                    onChange={e => {
                        if (!isControlled) setInternalChecked(e.target.checked)
                        onChange?.(e)
                    }}
                    className="sr-only"
                />
                {/* Thumb — white circle with colored ring + drop shadow */}
                <span
                    style={{
                        flexShrink: 0,
                        width: s.thumb,
                        height: s.thumb,
                        borderRadius: '50%',
                        backgroundColor: '#ffffff',
                        border: `2px solid ${checked ? '#41dbb6' : '#c7bfe9'}`,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                        transition: 'border-color 200ms',
                    }}
                />
            </span>

            {label && (
                <span style={{
                    fontSize: 'var(--text-body-default-size)',
                    lineHeight: 'var(--text-body-default-lh)',
                    fontWeight: 500,
                    color: '#2e2a41',
                    fontFamily: '"Google Sans Flex", sans-serif',
                }}>
                    {label}
                </span>
            )}
        </label>
    )
}
