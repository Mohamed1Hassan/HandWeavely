'use client';

import Script from 'next/script';

// ── Analytics Component ────────────────────────────────────────────────────────
// Uses Google Analytics (GA4) via next/script for optimal performance.
// Set NEXT_PUBLIC_GA_MEASUREMENT_ID in .env.local to enable.
//
// Usage: place <Analytics /> inside the root layout <body>.

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function Analytics() {
    if (!GA_ID) return null;

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_ID}', {
                        page_path: window.location.pathname,
                        anonymize_ip: true,
                        cookie_flags: 'SameSite=None;Secure'
                    });
                `}
            </Script>
        </>
    );
}

// ── Typed GA event helper ──────────────────────────────────────────────────────
type GTagEventParams = {
    [key: string]: string | number | boolean | null | undefined;
};

export function trackEvent(eventName: string, params?: GTagEventParams) {
    if (typeof window === 'undefined' || !GA_ID) return;

    // @ts-expect-error — gtag is loaded globally by the script above
    if (typeof window.gtag === 'function') {
        // @ts-expect-error
        window.gtag('event', eventName, params);
    }
}

// ── Pre-typed helpers for common e-commerce events ────────────────────────────
export const gaEvents = {
    addToCart: (productTitle: string, price: number) =>
        trackEvent('add_to_cart', {
            currency: 'USD',
            value: price,
            items: productTitle,
        }),

    beginCheckout: (total: number) =>
        trackEvent('begin_checkout', { currency: 'USD', value: total }),

    purchase: (orderNumber: string, total: number) =>
        trackEvent('purchase', {
            transaction_id: orderNumber,
            currency: 'USD',
            value: total,
        }),

    viewProduct: (productTitle: string) =>
        trackEvent('view_item', { items: productTitle }),

    search: (query: string) =>
        trackEvent('search', { search_term: query }),
};
