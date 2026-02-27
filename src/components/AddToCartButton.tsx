'use client';

import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { ShoppingBag } from 'lucide-react';

export default function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const { showToast } = useToast();

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
            dimensions: product.dimensions,
            material: product.material,
            quantity: 1,
            size: product.dimensions
        });
        showToast(`Added ${product.title} to cart`);
    };

    return (
        <button
            onClick={handleAddToCart}
            className="w-full bg-primary text-cream py-4 uppercase tracking-widest hover:bg-terracotta transition-colors flex items-center justify-center gap-2 group"
        >
            <ShoppingBag className="w-5 h-5 group-hover:animate-bounce" />
            Add to Cart
        </button>
    );
}
