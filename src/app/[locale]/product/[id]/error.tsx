'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ProductError({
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
        <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
            <h2 className="text-2xl font-serif text-[#2B2B2B] mb-4">
                Failed to load product
            </h2>
            <p className="text-gray-600 mb-6">
                We couldn't retrieve the product details. Please try again.
            </p>
            <div className="flex gap-4">
                <button
                    onClick={() => reset()}
                    className="px-6 py-2 bg-[#2B2B2B] text-white rounded-md hover:bg-black transition-colors"
                >
                    Try again
                </button>
                <Link
                    href="/collections/all"
                    className="px-6 py-2 border border-[#2B2B2B] text-[#2B2B2B] rounded-md hover:bg-gray-50 transition-colors"
                >
                    Browse All Rugs
                </Link>
            </div>
        </div>
    );
}
