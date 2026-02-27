'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { z } from 'zod';
import { CartItem } from '@/types';

interface CartContextType {
    items: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: number | string, size?: string) => void;
    updateQuantity: (id: number | string, quantity: number, size?: string) => void;
    clearCart: () => void;
    setItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
    totalItems: number;
    subtotal: number;
    isCartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// ── Zod schema: validates cart data loaded from localStorage ──────────────────
const CartItemSchema = z.object({
    id: z.union([z.string(), z.number()]),
    title: z.string(),
    price: z.number(),
    image: z.string(),
    category: z.string(),
    dimensions: z.string(),
    material: z.string(),
    quantity: z.number().min(1),
    discountPrice: z.number().optional(),
    slug: z.string().optional(),
    imageAlt: z.string().optional(),
    description: z.string().optional(),
    size: z.string().optional(),
});
const CartSchema = z.array(CartItemSchema);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Initial load from localStorage
    useEffect(() => {
        setIsMounted(true);
        const storedCart = localStorage.getItem('handweavely_cart');
        if (storedCart) {
            try {
                const parsed = CartSchema.safeParse(JSON.parse(storedCart));
                if (parsed.success) {
                    setItems(parsed.data as CartItem[]);
                } else {
                    // Data is corrupted or from an old app version — reset silently
                    console.warn('[Cart] Invalid localStorage data — clearing cart.');
                    localStorage.removeItem('handweavely_cart');
                }
            } catch (error) {
                console.error("Failed to parse cart from local storage", error);
                localStorage.removeItem('handweavely_cart');
            }
        }
    }, []);

    // Persist to localStorage whenever items change
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('handweavely_cart', JSON.stringify(items));
        }
    }, [items, isMounted]);

    const addToCart = (newItem: CartItem) => {
        setItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === newItem.id && item.size === newItem.size);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === newItem.id && item.size === newItem.size
                        ? { ...item, quantity: item.quantity + newItem.quantity }
                        : item
                );
            }
            return [...prevItems, newItem];
        });
        setIsCartOpen(true); // Open cart when adding item
    };

    const removeFromCart = (id: number | string, size?: string) => {
        setItems(prevItems => prevItems.filter(
            item => !(item.id === id && item.size === size)
        ));
    };

    const updateQuantity = (id: number | string, quantity: number, size?: string) => {
        if (quantity < 1) return;
        setItems(prevItems =>
            prevItems.map(item =>
                item.id === id && item.size === size ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setItems([]);
    };

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);

    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    const subtotal = items.reduce((total, item) => {
        const priceString = item.price.toString().replace(/[^0-9.]/g, '');
        const price = parseFloat(priceString);
        return total + (isNaN(price) ? 0 : price * item.quantity);
    }, 0);

    return (
        <CartContext.Provider value={{
            items,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            setItems,
            totalItems,
            subtotal,
            isCartOpen,
            openCart,
            closeCart
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
