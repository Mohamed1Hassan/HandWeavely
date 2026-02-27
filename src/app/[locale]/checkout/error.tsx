'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function CheckoutError({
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
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
            <div className="bg-red-50 p-6 rounded-lg max-w-md w-full">
                <h2 className="text-xl font-bold text-red-700 mb-2">Checkout Error</h2>
                <p className="text-red-600 mb-6">
                    There was a problem loading the checkout. This might be a temporary issue.
                </p>
                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => reset()}
                        className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                        Retry Checkout
                    </button>
                    <Link
                        href="/cart"
                        className="w-full px-4 py-2 bg-white border border-red-300 text-red-700 rounded hover:bg-red-50 transition"
                    >
                        Return to Cart
                    </Link>
                </div>
            </div>
        </div>
    );
}
