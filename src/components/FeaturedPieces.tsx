'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product } from '@/types';

export default function FeaturedPieces({ products, title = "Featured Pieces" }: { products: Product[], title?: string }) {

    return (
        <section className="py-24 bg-[#F9F4EC] px-6 md:px-12">
            <div className="container mx-auto">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="font-serif text-4xl md:text-5xl text-primary">{title}</h2>
                    <p className="text-primary/60 text-lg font-light tracking-wide">
                        Handpicked selections showcasing the finest of our artisan craftsmanship.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
                    {products.map((product) => (
                        <div key={product.id} className="group cursor-pointer">
                            {/* Image Container */}
                            <div className="relative aspect-square w-full overflow-hidden mb-6 bg-[#F0EBE0]">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                <button
                                    className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white rounded-full text-primary/70 hover:text-terracotta transition-colors opacity-0 group-hover:opacity-100 duration-300"
                                    aria-label={`Add ${product.title} to wishlist`}
                                >
                                    <Heart className="w-5 h-5" aria-hidden="true" />
                                </button>
                            </div>

                            {/* Info */}
                            <div className="space-y-2">
                                <Link href={`/product/${product.id}`}>
                                    <h3 className="font-serif text-2xl text-primary group-hover:text-terracotta transition-colors">
                                        {product.title}
                                    </h3>
                                </Link>
                                <p className="text-primary/50 text-sm font-light">
                                    {product.dimensions} • {product.material}
                                </p>
                                <p className="font-serif text-xl text-[#C49A6C]">
                                    ${product.price.toLocaleString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Button */}
                <div className="mt-16 text-center">
                    <Link
                        href={`/collections`}
                        className="inline-block bg-[#C49A6C] hover:bg-[#B0895E] text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                        View All Rugs
                    </Link>
                </div>

            </div>
        </section>
    );
}
