import Link from 'next/link'

export interface LegalSection {
    heading: string
    body: string[]
}

export interface LegalPageProps {
    title: string
    /** Human-readable last-updated date. */
    updated: string
    sections: LegalSection[]
}

/** Shared layout for the terms and privacy pages. */
export function LegalPage({ title, updated, sections }: LegalPageProps) {
    return (
        <article className="legal">
            <header className="legal-head">
                <h1 className="legal-title">{title}</h1>
                <p className="legal-updated">Last updated {updated}</p>
            </header>

            {sections.map((section) => (
                <section key={section.heading} className="legal-section">
                    <h2 className="legal-heading">{section.heading}</h2>
                    {section.body.map((paragraph, i) => (
                        <p key={i} className="legal-body">
                            {paragraph}
                        </p>
                    ))}
                </section>
            ))}

            <footer className="legal-foot">
                <Link href="/terms">Terms of Service</Link>
                <span aria-hidden="true">·</span>
                <Link href="/privacy">Privacy Policy</Link>
                <span aria-hidden="true">·</span>
                <Link href="/contact">Contact</Link>
            </footer>
        </article>
    )
}
