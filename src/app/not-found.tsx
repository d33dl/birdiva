import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
    return (
        <div className="flow-error">
            <span className="flow-error-code">404</span>
            <h1 className="flow-error-title">This page doesn&apos;t exist</h1>
            <p className="flow-error-copy">
                The link may be out of date, or the page may have moved.
            </p>
            <div className="flow-error-actions">
                <Link href="/" style={{ textDecoration: 'none' }}>
                    <Button variant="primary">Back to Birdiva</Button>
                </Link>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                    <Button variant="secondary">Contact us</Button>
                </Link>
            </div>
        </div>
    )
}
