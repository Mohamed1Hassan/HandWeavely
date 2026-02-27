'use client';

import { useEffect } from 'react';
import { Product } from '@/types';

interface RecentlyViewedTrackerProps {
    product: Product;
}

export default function RecentlyViewedTracker({ product }: RecentlyViewedTrackerProps) {
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const stored = localStorage.getItem('handweavely_recently_viewed');
        let products: Product[] = [];

        if (stored) {
            try {
                products = JSON.parse(stored);
            } catch (e) {
                products = [];
            }
        }

        // Filter out current product and keep last 10
        const filtered = products.filter((p) => p.id !== product.id);
        const updated = [product, ...filtered].slice(0, 10);

        localStorage.setItem('handweavely_recently_viewed', JSON.stringify(updated));
    }, [product]);

    return null;
}
