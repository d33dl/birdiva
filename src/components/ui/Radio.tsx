import { useState, type InputHTMLAttributes } from 'react'

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: string
}

export function Radio({ label, disabled, checked: controlledChecked, defaultChecked, onChange, className = '', ...props }: RadioProps) {
    const isControlled = controlledChecked !== undefined
    const [internalChecked, setInternalChecked] = useState(defaultChecked ?? false)
    const checked = isControlled ? controlledChecked : internalChecked

    return (
        <label
            className={[
                'inline-flex items-center gap-2 px-1 py-2 rounded-[8px] cursor-pointer select-none',
                disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#f4f2ff]',
                className,
            ].join(' ')}
        >
            <span className="relative flex items-center justify-center w-6 h-6 shrink-0">
                <input
                    {...props}
                    type="radio"
                    disabled={disabled}
                    checked={isControlled ? controlledChecked : internalChecked}
                    onChange={e => {
                        if (!isControlled) setInternalChecked(e.target.checked)
                        onChange?.(e)
                    }}
                    className="sr-only"
                />
                {/* outer ring */}
                <span
                    className="absolute inset-0 rounded-full border-2 transition-colors"
                    style={{
                        borderColor: checked ? '#7b61ff' : '#c7bfe9',
                        backgroundColor: '#ffffff',
                    }}
                />
                {/* inner dot */}
                <span
                    className="absolute w-2.5 h-2.5 rounded-full transition-transform"
                    style={{
                        backgroundColor: '#7b61ff',
                        transform: checked ? 'scale(1)' : 'scale(0)',
                    }}
                />
            </span>
            {label && (
                <span className="text-[15px] font-medium leading-[22px]" style={{ color: '#2e2a41' }}>
                    {label}
                </span>
            )}
        </label>
    )
}
