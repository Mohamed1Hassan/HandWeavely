import React, { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import CollectionsContent from "@/components/CollectionsContent";
import { getProducts } from "@/lib/sanityQueries";
import { CollectionsSkeleton } from "@/components/ui/Skeletons";
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Collections | HandWeavely',
    description: 'Explore our curated collections of handmade Egyptian rugs, from traditional Oushak designs to modern masterpieces.',
};

export const revalidate = 60;

async function CollectionsList() {
    const products = await getProducts();
    return <CollectionsContent products={products} />;
}

export default async function Collections() {
    return (
        <main className="min-h-screen bg-[#FDFBF7] flex flex-col">
            <Header />

            {/* Editorial Header with background image */}
            <div className="relative border-b border-[#E8E0D4] overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/assets/collections_hero.jpg"
                    alt="Collections"
                    fill
                    className="object-cover brightness-50"
                    priority
                    sizes="100vw"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

                {/* Text on top */}
                <div className="relative z-10 container mx-auto px-6 md:px-12 py-20 md:py-32">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-bold text-[#C49A6C] uppercase tracking-[0.3em] mb-4">
                            Handwoven · Ethically Sourced
                        </p>
                        <h1 className="font-serif text-5xl md:text-7xl text-white leading-[0.95] mb-6">
                            Our<br />Collections
                        </h1>
                        <p className="text-white/70 text-base font-light leading-relaxed max-w-md">
                            Each piece is a collaboration between centuries-old tradition and the hands of a master artisan.
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1">
                <Suspense fallback={<CollectionsSkeleton />}>
                    <CollectionsList />
                </Suspense>
            </div>

            <Footer />
        </main>
    );
}
