'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

interface Product {
    id: string;
    title: string;
    price: number;
    discountPrice?: number;
    slug?: string;
    image: string;
    category: string;
    dimensions: string;
    material: string;
}

interface ProductCardProps {
    product: Product;
    featured?: boolean; // large hero card
    index?: number;
}

export default function ProductCard({ product, featured = false, index = 0 }: ProductCardProps) {
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const isSaved = isInWishlist(product.id);
    const { showToast } = useToast();

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isSaved) {
            removeFromWishlist(product.id);
            showToast('Removed from wishlist', 'info');
        } else {
            addToWishlist({ ...product, material: product.material || '' });
            showToast('Saved to wishlist ♥', 'success');
        }
    };

    const productHref = `/product/${product.slug || product.id}`;
    const hasDiscount = product.discountPrice && product.discountPrice < product.price;
    const discountPercent = hasDiscount
        ? Math.round((1 - product.discountPrice! / product.price) * 100)
        : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            className="group relative"
        >
            <Link href={productHref} className="block">
                {/* Image — full bleed, no padding */}
                <div className={`relative overflow-hidden bg-[#E8E0D4] ${featured ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}>
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes={featured
                            ? "(max-width: 768px) 100vw, 50vw"
                            : "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                        }
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Dark gradient overlay — always present at bottom, intensifies on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                    {/* Discount badge */}
                    {hasDiscount && (
                        <span className="absolute top-4 left-4 bg-[#C49A6C] text-white text-[10px] font-bold px-2.5 py-1 tracking-[0.15em] uppercase z-10">
                            −{discountPercent}%
                        </span>
                    )}

                    {/* Wishlist */}
                    <button
                        onClick={handleWishlistClick}
                        aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                        className={`absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300
                            ${isSaved
                                ? 'bg-white text-terracotta opacity-100'
                                : 'bg-white/0 border border-white/40 text-white opacity-0 group-hover:opacity-100 hover:bg-white hover:text-terracotta'
                            }`}
                    >
                        <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>

                    {/* Info panel — slides up from bottom on hover */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-400 ease-out">
                        <div className="flex items-end justify-between">
                            <div>
                                <p className="text-white/60 text-[10px] uppercase tracking-[0.2em] mb-1 font-medium">
                                    {product.material} · {product.dimensions}
                                </p>
                                <h3 className={`font-serif text-white leading-tight ${featured ? 'text-2xl' : 'text-lg'}`}>
                                    {product.title}
                                </h3>
                                <div className="flex items-center gap-2 mt-2">
                                    {hasDiscount ? (
                                        <>
                                            <span className="font-serif text-[#C49A6C] text-lg font-medium">
                                                ${product.discountPrice?.toLocaleString()}
                                            </span>
                                            <span className="text-white/50 line-through text-sm">
                                                ${product.price.toLocaleString()}
                                            </span>
                                        </>
                                    ) : (
                                        <span className="font-serif text-white/90 text-lg font-medium">
                                            ${product.price.toLocaleString()}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Arrow icon CTA */}
                            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-[#C49A6C] group-hover:border-[#C49A6C] shrink-0">
                                <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
