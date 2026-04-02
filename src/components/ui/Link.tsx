import { type AnchorHTMLAttributes } from 'react'
import { Icon } from './Icon'

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    leadingIcon?: string
    trailingIcon?: string
    visited?: boolean
    disabled?: boolean
}

export function Link({
    leadingIcon,
    trailingIcon,
    visited = false,
    disabled = false,
    children,
    className = '',
    ...props
}: LinkProps) {
    const color = visited ? '#7bacc8' : '#7b61ff'

    return (
        <a
            {...props}
            aria-disabled={disabled}
            tabIndex={disabled ? -1 : undefined}
            className={[
                'inline-flex items-center gap-2 min-h-[36px] px-2 py-1',
                'rounded-[8px] text-[15px] font-medium leading-[22px] transition-colors',
                'focus-visible:outline-2 focus-visible:outline-offset-2',
                !visited && !disabled ? 'hover:underline' : '',
                disabled ? 'pointer-events-none' : '',
                className,
            ].join(' ')}
            style={{ color: disabled ? '#c7bfe9' : color }}
        >
            {leadingIcon && <Icon name={leadingIcon} size={18} />}
            {children}
            {trailingIcon && <Icon name={trailingIcon} size={18} />}
        </a>
    )
}
