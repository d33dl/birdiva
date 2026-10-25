import { Checkbox } from './Checkbox'

export interface CheckPillProps {
    label: string
    checked: boolean
    onChange: () => void
    /** Accessible name when the visible label needs more context. */
    ariaLabel?: string
    disabled?: boolean
}

/** Checkbox styled as a selectable pill, for compact multi-select filters. */
export function CheckPill({ label, checked, onChange, ariaLabel, disabled = false }: CheckPillProps) {
    return (
        <label className="ui-checkpill" data-checked={checked} data-disabled={disabled}>
            <Checkbox
                checked={checked}
                onChange={onChange}
                disabled={disabled}
                aria-label={ariaLabel ?? label}
            />
            <span>{label}</span>
        </label>
    )
}
