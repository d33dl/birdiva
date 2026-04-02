import { useState, type InputHTMLAttributes } from 'react'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: string
    inline?: boolean
}

export function Checkbox({ label, inline = false, disabled, defaultChecked, checked: controlledChecked, onChange, className = '', ...props }: CheckboxProps) {
    const isControlled = controlledChecked !== undefined
    const [internalChecked, setInternalChecked] = useState(defaultChecked ?? false)
    const checked = isControlled ? controlledChecked : internalChecked

    return (
        <label
            className={[
                'inline-flex items-center gap-2 rounded-[8px] cursor-pointer select-none',
                inline ? 'p-2' : 'px-1 py-2',
                disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#f4f2ff]',
                className,
            ].join(' ')}
        >
            <span className="relative flex items-center justify-center w-6 h-6 shrink-0">
                <input
                    {...props}
                    type="checkbox"
                    disabled={disabled}
                    checked={isControlled ? controlledChecked : internalChecked}
                    onChange={e => {
                        if (!isControlled) setInternalChecked(e.target.checked)
                        onChange?.(e)
                    }}
                    className="sr-only"
                />
                {/* box */}
                <span
                    className="absolute inset-0 rounded-[5px] border-2 transition-colors"
                    style={{
                        borderColor: checked ? '#7b61ff' : '#c7bfe9',
                        backgroundColor: checked ? '#7b61ff' : '#ffffff',
                    }}
                />
                {/* checkmark */}
                <span
                    className="material-symbols-rounded absolute text-white transition-opacity"
                    style={{
                        fontSize: 16,
                        fontVariationSettings: "'FILL' 1, 'wght' 700, 'GRAD' 0, 'opsz' 16",
                        lineHeight: 1,
                        opacity: checked ? 1 : 0,
                    }}
                >
                    check
                </span>
            </span>
            {label && (
                <span className="text-[15px] font-medium leading-[22px]" style={{ color: '#2e2a41' }}>
                    {label}
                </span>
            )}
        </label>
    )
}
