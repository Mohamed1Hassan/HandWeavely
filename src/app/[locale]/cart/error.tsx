'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function CartError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h2 className="text-2xl font-serif mb-4">Your cart is unavailable</h2>
            <p className="text-gray-600 mb-8">
                We encountered an error loading your shopping cart.
            </p>
            <button
                onClick={() => reset()}
                className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition"
            >
                Try Again
            </button>
        </div>
    );
}
