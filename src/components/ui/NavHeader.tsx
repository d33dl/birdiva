import { Avatar } from './Avatar'

// Design tokens from tier 1 Figma:
// Desk header: h-72 w-1040 bg-rgba(255,255,255,0.7) backdrop-blur-10 border-#f4f2ff rounded-16
// Mob header guest: h-105 w-344 bg-rgba(255,255,255,0.7) backdrop-blur-10 border-#f4f2ff rounded-8 shadow
// Mob header logged: h-64 w-360 bg-white shadow-[0px_1px_0px_rgba(130,130,130,0.25)]
// Buttons: min-h-44 px-16 py-12 rounded-8 (desk); min-h-36 px-12 py-8 rounded-8 (mob)
// Font: Google Sans Flex Medium 15px/20px (desk), 14px/19px (mob)

interface NavHeaderProps {
    state?: 'guest' | 'logged'
    onGetStarted?: () => void
    onLogin?: () => void
    className?: string
}

export function DeskHeader({
    state = 'guest',
    onGetStarted,
    onLogin,
    className = '',
}: NavHeaderProps) {
    return (
        <div
            className={['relative overflow-hidden flex items-center justify-between', className].join(' ')}
            style={{
                height: 72,
                width: 1040,
                backgroundColor: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid #f4f2ff',
                borderRadius: 16,
                fontFamily: '"Google Sans Flex", sans-serif',
            }}
        >
            {/* Logo */}
            <div className="flex items-center" style={{ paddingLeft: 28 }}>
                <img src="/logo.svg" alt="birdiva" style={{ width: 80, height: 19 }} />
            </div>

            {/* Nav links */}
            <div className="flex items-center" style={{ paddingLeft: 28, gap: 51 }}>
                <a
                    href="#"
                    className="whitespace-nowrap hover:text-[#7b61ff] transition-colors"
                    style={{ color: '#2e2a41', fontSize: 'var(--text-btn-md-size)', fontWeight: 'var(--text-btn-md-weight)', lineHeight: 'var(--text-btn-md-lh)' }}
                >
                    Blog
                </a>
                <a
                    href="#"
                    className="whitespace-nowrap hover:text-[#7b61ff] transition-colors"
                    style={{ color: '#2e2a41', fontSize: 'var(--text-btn-md-size)', fontWeight: 'var(--text-btn-md-weight)', lineHeight: 'var(--text-btn-md-lh)' }}
                >
                    About us
                </a>
            </div>

            {/* CTAs */}
            <div
                className="flex items-center gap-[12px]"
                style={{ paddingRight: 28 }}
            >
                {state === 'guest' && (
                    <button
                        type="button"
                        onClick={onGetStarted}
                        className="flex items-center justify-center rounded-[8px] transition-opacity hover:opacity-90"
                        style={{
                            backgroundColor: '#7b61ff',
                            minHeight: 44,
                            paddingLeft: 16,
                            paddingRight: 16,
                            paddingTop: 12,
                            paddingBottom: 12,
                            color: '#ffffff',
                            fontSize: 'var(--text-btn-md-size)',
                            fontWeight: 'var(--text-btn-md-weight)',
                            lineHeight: 'var(--text-btn-md-lh)',
                        }}
                    >
                        Get started
                    </button>
                )}
                {state === 'logged' && (
                    <>
                        <button
                            type="button"
                            onClick={onGetStarted}
                            className="flex items-center gap-[4px] justify-center rounded-[8px] transition-opacity hover:opacity-90"
                            style={{
                                backgroundColor: '#e9e5ff',
                                minHeight: 44,
                                paddingLeft: 16,
                                paddingRight: 16,
                                paddingTop: 8,
                                paddingBottom: 8,
                                color: '#7b61ff',
                                fontSize: 'var(--text-btn-md-size)',
                                fontWeight: 'var(--text-btn-md-weight)',
                                lineHeight: 'var(--text-btn-md-lh)',
                            }}
                        >
                            Upgrade
                        </button>
                        <button
                            type="button"
                            onClick={onLogin}
                            className="flex items-center justify-center rounded-[8px] transition-opacity hover:opacity-90"
                            style={{
                                backgroundColor: '#e9e5ff',
                                minHeight: 44,
                                paddingLeft: 16,
                                paddingRight: 16,
                                paddingTop: 12,
                                paddingBottom: 12,
                                color: '#7b61ff',
                                fontSize: 'var(--text-btn-md-size)',
                                fontWeight: 'var(--text-btn-md-weight)',
                                lineHeight: 'var(--text-btn-md-lh)',
                            }}
                        >
                            Log in
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export function MobHeader({
    state = 'guest',
    onGetStarted,
    onLogin,
    className = '',
}: NavHeaderProps) {
    const isLogged = state === 'logged'

    return (
        <div
            className={['relative', className].join(' ')}
            style={isLogged ? {
                width: 360,
                height: 64,
                backgroundColor: '#ffffff',
                boxShadow: '0px 1px 0px 0px rgba(130,130,130,0.25)',
                fontFamily: '"Google Sans Flex", sans-serif',
            } : {
                width: 344,
                height: 105,
                backgroundColor: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(10px)',
                border: '1px solid #f4f2ff',
                borderRadius: 8,
                boxShadow: '0px 4px 20px 0px rgba(31,19,88,0.08)',
                overflow: 'hidden',
                fontFamily: '"Google Sans Flex", sans-serif',
            }}
        >
            {/* Logo — Figma mob: w-77.4 h-18 */}
            <div
                className="absolute flex items-center"
                style={isLogged
                    ? { left: 12, top: '50%', transform: 'translateY(-50%)' }
                    : { left: 11, top: 20 }
                }
            >
                <img src="/logo.svg" alt="birdiva" style={{ width: 77, height: 18 }} />
            </div>

            {/* CTAs */}
            <div
                className="absolute flex items-center"
                style={isLogged
                    ? { right: 12, top: 14, gap: 4 }
                    : { right: 11, top: 11, gap: 8 }
                }
            >
                {state === 'guest' && (
                    <>
                        <button
                            type="button"
                            onClick={onLogin}
                            className="flex items-center justify-center rounded-[8px]"
                            style={{
                                backgroundColor: '#e9e5ff',
                                minHeight: 36,
                                paddingLeft: 12,
                                paddingRight: 12,
                                paddingTop: 8,
                                paddingBottom: 8,
                                color: '#7b61ff',
                                fontSize: 'var(--text-btn-sm-size)',
                                fontWeight: 'var(--text-btn-sm-weight)',
                                lineHeight: 'var(--text-btn-sm-lh)',
                            }}
                        >
                            Log in
                        </button>
                        <button
                            type="button"
                            onClick={onGetStarted}
                            className="flex items-center justify-center rounded-[8px]"
                            style={{
                                backgroundColor: '#7b61ff',
                                minHeight: 36,
                                paddingLeft: 12,
                                paddingRight: 12,
                                paddingTop: 8,
                                paddingBottom: 8,
                                color: '#ffffff',
                                fontSize: 'var(--text-btn-sm-size)',
                                fontWeight: 'var(--text-btn-sm-weight)',
                                lineHeight: 'var(--text-btn-sm-lh)',
                            }}
                        >
                            Get started
                        </button>
                    </>
                )}
                {isLogged && (
                    <>
                        <button
                            type="button"
                            onClick={onGetStarted}
                            className="flex items-center gap-[4px] justify-center rounded-[8px]"
                            style={{
                                backgroundColor: '#e9e5ff',
                                minHeight: 36,
                                paddingLeft: 12,
                                paddingRight: 12,
                                paddingTop: 8,
                                paddingBottom: 8,
                                color: '#7b61ff',
                                fontSize: 'var(--text-btn-sm-size)',
                                fontWeight: 'var(--text-btn-sm-weight)',
                                lineHeight: 'var(--text-btn-sm-lh)',
                            }}
                        >
                            Upgrade
                        </button>
                        <button
                            type="button"
                            onClick={onLogin}
                            className="flex items-center justify-center rounded-[8px]"
                            style={{
                                backgroundColor: '#e9e5ff',
                                minHeight: 36,
                                paddingLeft: 12,
                                paddingRight: 12,
                                paddingTop: 8,
                                paddingBottom: 8,
                                color: '#7b61ff',
                                fontSize: 'var(--text-btn-sm-size)',
                                fontWeight: 'var(--text-btn-sm-weight)',
                                lineHeight: 'var(--text-btn-sm-lh)',
                            }}
                        >
                            Log in
                        </button>
                    </>
                )}
            </div>

            {/* Nav links (guest only, below fold) */}
            {state === 'guest' && (
                <div className="absolute flex items-center" style={{ left: 11, top: 64, gap: 32 }}>
                    <a href="#" style={{ color: '#000000', fontSize: 'var(--text-btn-md-size)', fontWeight: 'var(--text-btn-md-weight)', lineHeight: 'var(--text-btn-md-lh)' }}>Blog</a>
                    <a href="#" style={{ color: '#000000', fontSize: 'var(--text-btn-md-size)', fontWeight: 'var(--text-btn-md-weight)', lineHeight: 'var(--text-btn-md-lh)' }}>About us</a>
                </div>
            )}
        </div>
    )
}
