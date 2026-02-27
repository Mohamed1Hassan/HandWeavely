'use client';

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTranslations } from 'next-intl';

export default function NotFound() {
    const t = useTranslations('NotFound');

    return (
        <main className="min-h-screen flex flex-col bg-[#F9F4EC]">
            <Header />

            <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20">
                <span className="text-terracotta font-serif text-9xl font-bold opacity-20 select-none">404</span>

                <div className="-mt-12 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">{t('title')}</h1>
                    <p className="text-gray-600 text-lg max-w-md mx-auto mb-8">
                        {t('description')}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/"
                            className="flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition-colors"
                        >
                            <Home size={18} />
                            {t('returnHome')}
                        </Link>
                        <Link
                            href="/collections"
                            className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-gray-200 text-primary rounded-md font-medium hover:bg-gray-50 transition-colors"
                        >
                            <ArrowLeft size={18} />
                            {t('browseCollections')}
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
