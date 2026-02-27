'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push('/');
        }, 1500);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F1EA]">
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-[#C28562] border-t-transparent rounded-full animate-spin mx-auto mb-8"></div>
                <h1 className="font-serif text-3xl text-[#2B2B2B] mb-2">Signing Out</h1>
                <p className="text-gray-500 tracking-wide">Thank you for visiting. See you soon.</p>
            </div>
        </div>
    );
}
