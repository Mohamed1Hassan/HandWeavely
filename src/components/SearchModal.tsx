'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { clsx } from 'clsx';
import { PRODUCTS } from '@/lib/products';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto focus when opened
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setQuery(''); // Reset query on close
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const filteredProducts = query
        ? PRODUCTS.filter(p =>
            p.title.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase()) ||
            p.material.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5) // Limit to 5 results
        : [];

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex flex-col">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full bg-[#F9F4EC] shadow-2xl animate-slide-down">
                <div className="container mx-auto px-4 py-6">
                    <div className="relative flex items-center">
                        <Search className="absolute left-0 w-6 h-6 text-primary/40 pointer-events-none" />
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search for rugs, styles, or materials..."
                            className="w-full bg-transparent border-0 border-b-2 border-primary/10 py-4 pl-10 pr-12 text-2xl font-serif text-primary placeholder:text-primary/30 focus:outline-none focus:border-terracotta focus:ring-0 transition-colors"
                        />
                        <button
                            onClick={onClose}
                            className="absolute right-0 p-2 text-primary/50 hover:text-primary transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Results Area */}
                    <div className="mt-8 min-h-[300px] pb-8">
                        {query ? (
                            filteredProducts.length > 0 ? (
                                <div className="space-y-2">
                                    <h3 className="text-xs font-bold text-primary/40 uppercase tracking-wider mb-4">Products</h3>
                                    {filteredProducts.map(product => (
                                        <Link
                                            key={product.id}
                                            href={`/product/${product.id}`}
                                            onClick={onClose}
                                            className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/50 transition-colors group"
                                        >
                                            <div className="relative w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={product.image}
                                                    alt={product.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-serif text-lg text-primary group-hover:text-terracotta transition-colors">{product.title}</h4>
                                                <p className="text-sm text-primary/60">{product.category} • {product.dimensions}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-medium text-primary">${product.price.toLocaleString()}</p>
                                                <ChevronRight className="w-4 h-4 text-primary/30 ml-auto mt-1 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </Link>
                                    ))}
                                    <div className="mt-4 pt-4 border-t border-primary/10 text-center">
                                        <Link
                                            href={`/search?q=${encodeURIComponent(query)}`}
                                            onClick={onClose}
                                            className="inline-block text-sm font-medium text-terracotta hover:text-terracotta/80 transition-colors"
                                        >
                                            View all results
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12 text-primary/40">
                                    <p className="text-lg">No matches found for "{query}"</p>
                                </div>
                            )
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="col-span-full mb-2">
                                    <h3 className="text-xs font-bold text-primary/40 uppercase tracking-wider">Popular Collections</h3>
                                </div>
                                {['Vintage', 'Modern', 'Luxury', 'Runners'].map(cat => (
                                    <Link
                                        key={cat}
                                        href={`/collections?category=${cat}`}
                                        onClick={onClose}
                                        className="p-4 bg-white rounded-lg border border-primary/5 hover:border-terracotta/30 hover:shadow-md transition-all text-center"
                                    >
                                        <span className="font-serif text-primary">{cat}</span>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
