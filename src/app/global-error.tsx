'use client'

/**
 * Last-resort boundary: replaces the root layout, so it cannot rely on app
 * styles or components and ships its own minimal markup.
 */
export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <html lang="en">
            <body
                style={{
                    margin: 0,
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    background: '#fbfaff',
                    color: '#2e2a41',
                }}
            >
                <div style={{ textAlign: 'center', padding: 32, maxWidth: 420 }}>
                    <h1 style={{ fontSize: 24, margin: '0 0 8px' }}>Something went wrong</h1>
                    <p style={{ color: '#7e7c8b', lineHeight: 1.5, margin: '0 0 20px' }}>
                        Birdiva hit an unexpected error. Reloading usually fixes it.
                        {error.digest ? ` Reference: ${error.digest}` : ''}
                    </p>
                    <button
                        type="button"
                        onClick={reset}
                        style={{
                            minHeight: 44,
                            padding: '0 24px',
                            border: 'none',
                            borderRadius: 8,
                            background: '#7b61ff',
                            color: '#fff',
                            fontSize: 15,
                            fontWeight: 500,
                            cursor: 'pointer',
                        }}
                    >
                        Reload
                    </button>
                </div>
            </body>
        </html>
    )
}
