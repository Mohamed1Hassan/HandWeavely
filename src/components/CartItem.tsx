"use client";

import Image from "next/image";
import { Heart, Trash2 } from "lucide-react";
import QuantitySelector from "./QuantitySelector";

interface CartItemProps {
    id: string | number;
    imageSrc: string;
    title: string;
    collection?: string;
    tags: string[];
    price: number | string;
    originalPrice?: number;
    quantity: number;
    stockStatus: "In Stock" | "Out of Stock";
    size?: string;
    origin?: string;
    onUpdateQuantity: (newQuantity: number) => void;
    onRemove: () => void;
    onSaveForLater: () => void;
}

export default function CartItem({
    imageSrc,
    title,
    collection,
    tags,
    price,
    originalPrice,
    quantity,
    stockStatus,
    size,
    origin,
    onUpdateQuantity,
    onRemove,
    onSaveForLater,
}: CartItemProps) {
    const formatPrice = (amount: number | string) => {
        const numericAmount = typeof amount === 'string'
            ? parseFloat(amount.replace(/[^0-9.]/g, ''))
            : amount;

        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 0,
        }).format(isNaN(numericAmount) ? 0 : numericAmount);
    };

    const savings = originalPrice ? originalPrice - (typeof price === 'string' ? parseFloat(price.replace(/[^0-9.]/g, '')) : price) : 0;

    return (
        <div className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            {/* Product Image */}
            <div className="relative w-full sm:w-40 aspect-[4/5] sm:aspect-square flex-shrink-0 bg-gray-50 rounded-md overflow-hidden">
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Product Details */}
            <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <h3 className="text-xl font-serif text-primary mb-1">{title}</h3>
                        {collection && <p className="text-terracotta text-sm mb-3">{collection}</p>}

                        <div className="flex flex-wrap gap-2 mb-3">
                            {tags.map((tag) => (
                                <span key={tag} className="px-2 py-1 bg-secondary/20 text-xs font-medium text-primary/80 rounded">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="space-y-1 text-sm text-gray-500 mb-4">
                            {size && <p>Size: {size}</p>}
                            {origin && <p>Origin: {origin}</p>}
                        </div>
                    </div>

                    <div className="text-right">
                        {originalPrice && (
                            <p className="text-sm text-gray-400 line-through mb-1">
                                {formatPrice(originalPrice)}
                            </p>
                        )}
                        <p className="text-xl font-medium text-primary">
                            {formatPrice(price)}
                        </p>
                        {savings > 0 && (
                            <p className="text-xs text-olive font-medium mt-1">
                                Save {formatPrice(savings)}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-50 mt-auto">
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-400">Quantity</span>
                            <QuantitySelector
                                quantity={quantity}
                                onIncrease={() => onUpdateQuantity(quantity + 1)}
                                onDecrease={() => onUpdateQuantity(quantity - 1)}
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs text-gray-400">Stock Status</span>
                            <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${stockStatus === 'In Stock' ? 'bg-green-500' : 'bg-red-500'}`} />
                                <span className="text-sm font-medium text-green-700">{stockStatus}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                        <button
                            onClick={onSaveForLater}
                            className="flex items-center gap-2 hover:text-primary transition-colors group"
                        >
                            <Heart size={16} className="group-hover:fill-current" />
                            Save for Later
                        </button>
                        <span className="w-px h-4 bg-gray-200" />
                        <button
                            onClick={onRemove}
                            className="flex items-center gap-2 hover:text-red-600 transition-colors"
                        >
                            <Trash2 size={16} />
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
