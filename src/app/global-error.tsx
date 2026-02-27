'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <html>
            <body className="font-sans">
                <main className="min-h-screen flex flex-col items-center justify-center bg-[#FDFBF7] text-center p-6">
                    <h2 className="text-3xl font-serif text-[#2B2B2B] mb-4">Something went wrong!</h2>
                    <p className="text-gray-600 mb-8 max-w-md">
                        We apologize for the inconvenience. An unexpected error has occurred.
                    </p>
                    <button
                        onClick={() => reset()}
                        className="px-6 py-3 bg-[#2B2B2B] text-white rounded-sm font-medium hover:bg-black transition-colors"
                    >
                        Try again
                    </button>
                </main>
            </body>
        </html>
    );
}
