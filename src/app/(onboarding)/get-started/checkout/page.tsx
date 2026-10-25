import type { Metadata } from 'next'
import { CheckoutContent } from './checkout-content'

export const metadata: Metadata = {
    title: 'Checkout — Birdiva',
    robots: { index: false, follow: false },
}

export default function CheckoutPage() {
    return <CheckoutContent />
}
