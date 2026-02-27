'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useWishlist } from '@/context/WishlistContext';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function WishlistPage() {
    const { items } = useWishlist();

    return (
        <main className="min-h-screen bg-[#FDFBF7] flex flex-col">
            <Header />

            <div className="flex-1 container mx-auto px-4 py-12 md:py-16">
                <div className="mb-10 text-center">
                    <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">Your Wishlist</h1>
                    <p className="text-primary/70 max-w-2xl mx-auto">
                        A curated collection of your favorite pieces.
                    </p>
                </div>

                {items.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
                        {items.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                            <Heart className="w-8 h-8 text-gray-300" />
                        </div>
                        <h2 className="text-xl font-medium text-primary mb-2">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-8 text-center max-w-md">
                            Save items you love to your wishlist to revisit them later.
                            Start exploring our collections.
                        </p>
                        <Link
                            href="/collections"
                            className="px-8 py-3 bg-primary text-white font-medium rounded hover:bg-primary/90 transition-colors"
                        >
                            Browse Collections
                        </Link>
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
