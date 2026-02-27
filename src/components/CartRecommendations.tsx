"use client";

import Image from "next/image";
import { Heart } from "lucide-react";

interface Product {
    id: string;
    title: string;
    collection: string;
    price: number;
    imageSrc: string;
    badge?: "New Arrival" | "Best Seller";
}

const recommendations: Product[] = [
    {
        id: "r1",
        title: "Afghan Tribal Rug",
        collection: "Handwoven Heritage Collection",
        price: 2450,
        imageSrc: "/assets/recommendations/afghan_tribal.jpg",
        badge: "New Arrival",
    },
    {
        id: "r2",
        title: "Indian Dhurrie Runner",
        collection: "Contemporary Artisan Collection",
        price: 890,
        imageSrc: "/assets/recommendations/indian_dhurrie.jpg",
    },
    {
        id: "r3",
        title: "Heriz Medallion Rug",
        collection: "Vintage Persian Collection",
        price: 3750,
        imageSrc: "/assets/recommendations/heriz_medallion.jpg",
        badge: "Best Seller",
    },
];

export default function CartRecommendations() {
    const formatPrice = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="py-12 border-t border-gray-100 bg-[#F9F7F2]">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-serif text-primary mb-2">You May Also Love</h2>
                    <p className="text-gray-500 text-sm">
                        Handpicked treasures that complement your selections
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {recommendations.map((product) => (
                        <div
                            key={product.id}
                            className="group bg-white rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                <Image
                                    src={product.imageSrc}
                                    alt={product.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {product.badge && (
                                    <span className={`absolute top-3 left-3 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-primary rounded-sm ${product.badge === 'New Arrival' ? 'bg-[#A65A3A]/20' : 'bg-[#D4AF37]/20'}`}>
                                        {product.badge}
                                    </span>
                                )}

                                <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-300">
                                    <Heart size={16} />
                                </button>
                            </div>

                            <div className="p-5">
                                <h3 className="font-serif text-lg text-primary mb-1">
                                    {product.title}
                                </h3>
                                <p className="text-xs text-gray-500 mb-4">{product.collection}</p>

                                <div className="flex items-center justify-between">
                                    <span className="font-serif text-lg text-terracotta font-medium">
                                        {formatPrice(product.price)}
                                    </span>
                                    <button className="px-4 py-2 bg-[#C49A6C] text-white text-xs font-medium uppercase tracking-wide rounded hover:bg-[#b0885c] transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
