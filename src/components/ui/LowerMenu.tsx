import { Icon } from './Icon'

export type AccountType = 'free' | 'pro'

interface LowerMenuProps {
    accountType?: AccountType
    userName?: string
    onLogout?: () => void
    onUpgrade?: () => void
    collapsed?: boolean
    className?: string
}

export function LowerMenu({
    accountType = 'free',
    userName = 'Fura',
    onLogout,
    onUpgrade,
    collapsed = false,
    className = '',
}: LowerMenuProps) {
    if (collapsed) {
        return (
            <div
                className={['flex flex-col gap-[4px] w-full rounded-[8px] p-[8px]', className].join(' ')}
                style={{ backgroundColor: '#ffffff', fontFamily: 'Commissioner, sans-serif' }}
            >
                <div
                    className="flex items-center justify-center w-full rounded-[8px]"
                    style={{ height: 36, paddingLeft: 12, paddingRight: 12, paddingTop: 12, paddingBottom: 12 }}
                >
                    <Icon name="person" size={24} className="text-[#2e2a41]" />
                </div>
                <button
                    type="button"
                    onClick={onLogout}
                    className="flex items-center justify-center w-full rounded-[8px] hover:bg-[#f4f2ff] transition-colors"
                    style={{ height: 36, paddingLeft: 12, paddingRight: 12, paddingTop: 12, paddingBottom: 12, color: '#2e2a41' }}
                    aria-label="Log out"
                >
                    <Icon name="logout" size={24} />
                </button>
            </div>
        )
    }

    return (
        // gap-px = 1px between upsell card and user row
        <div
            className={['flex flex-col items-start', className].join(' ')}
            style={{ gap: 1, fontFamily: 'Commissioner, sans-serif', width: 222 }}
        >
            {/* Upsell section — free only */}
            {accountType === 'free' && (
                <div
                    className="flex flex-col items-start w-full"
                    style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px 12px 0 0',
                        gap: 8,
                        padding: '12px 16px',
                    }}
                >
                    {/* Account type: Free */}
                    <p style={{ color: '#2e2a41', width: 191, fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)' }}>
                        Account type: <strong>Free</strong>
                    </p>
                    {/* Upsell copy */}
                    <p style={{ color: '#2e2a41', width: 191, fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)' }}>
                        Get <strong>Birdiva Pro</strong> to access all features
                    </p>
                    {/* CTA button — bg #e9e5ff, purple text, min-h-44, px-16 py-8 rounded-8 */}
                    <button
                        type="button"
                        onClick={onUpgrade}
                        className="flex items-center justify-center w-full rounded-[8px] transition-colors hover:bg-[#ddd8ff]"
                        style={{
                            backgroundColor: '#e9e5ff',
                            minHeight: 44,
                            paddingLeft: 16,
                            paddingRight: 16,
                            paddingTop: 8,
                            paddingBottom: 8,
                        }}
                    >
                        <span
                            style={{ color: '#7b61ff', fontSize: 'var(--text-btn-md-size)', fontWeight: 'var(--text-btn-md-weight)', lineHeight: 'var(--text-btn-md-lh)' }}
                        >
                            Get Birdiva Pro
                        </span>
                    </button>
                </div>
            )}

            {/* Pro account type row (no upsell) */}
            {accountType === 'pro' && (
                <div
                    className="flex flex-col items-start w-full"
                    style={{
                        backgroundColor: '#ffffff',
                        borderRadius: '12px 12px 0 0',
                        padding: '12px 16px',
                    }}
                >
                    <div className="flex items-center gap-[4px]">
                        <p style={{ color: '#2e2a41', fontSize: 'var(--text-body-default-size)', lineHeight: 'var(--text-body-default-lh)' }}>
                            Account type:
                        </p>
                        <ProBadge />
                    </div>
                </div>
            )}

            {/* User row — bottom rounded corners */}
            <div
                className="flex items-center justify-between w-full"
                style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '0 0 12px 12px',
                    padding: '12px 16px',
                }}
            >
                <div className="flex items-center gap-[8px]">
                    <Icon name="person" size={24} className="text-[#2e2a41]" />
                    <span style={{ color: '#2e2a41', width: 126, fontSize: 'var(--text-body-accent-size)', fontWeight: 'var(--text-body-accent-weight)', lineHeight: 'var(--text-body-accent-lh)' }}>
                        {userName}
                    </span>
                </div>
                <button
                    type="button"
                    onClick={onLogout}
                    className="flex items-center justify-center"
                    style={{ color: '#7e7c8b' }}
                    aria-label="Log out"
                >
                    <Icon name="logout" size={24} />
                </button>
            </div>
        </div>
    )
}

export function ProBadge({ className = '' }: { className?: string }) {
    return (
        <span
            className={['inline-flex items-center justify-center rounded-[20px]', className].join(' ')}
            style={{
                fontSize: 'var(--text-badge-size)',
                fontWeight: 'var(--text-badge-weight)',
                fontStyle: 'var(--text-badge-style)',
                background: 'linear-gradient(180deg, #7b61ff 0%, #5f44e8 100%)',
                border: '1px solid #ffffff',
                color: '#ffffff',
                fontFamily: 'Commissioner, sans-serif',
                lineHeight: 'normal',
                paddingTop: 1,
                paddingBottom: 2,
                paddingLeft: 5,
                paddingRight: 4,
            }}
        >
            PRO
        </span>
    )
}
