'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '@/types';

interface WishlistContextType {
    items: Product[];
    addToWishlist: (product: Product) => void;
    removeFromWishlist: (productId: string) => void;
    isInWishlist: (productId: string) => boolean;
    clearWishlist: () => void;
    totalItems: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<Product[]>([]);
    const [isMounted, setIsMounted] = useState(false);

    // Initial load from localStorage
    useEffect(() => {
        setIsMounted(true);
        const storedWishlist = localStorage.getItem('handweavely_wishlist');
        if (storedWishlist) {
            try {
                setItems(JSON.parse(storedWishlist));
            } catch (error) {
                console.error("Failed to parse wishlist from local storage", error);
            }
        }
    }, []);

    // Persist to localStorage whenever items change
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('handweavely_wishlist', JSON.stringify(items));
        }
    }, [items, isMounted]);

    const addToWishlist = (product: Product) => {
        setItems(prevItems => {
            if (!prevItems.find(item => item.id === product.id)) {
                return [...prevItems, product];
            }
            return prevItems;
        });
    };

    const removeFromWishlist = (productId: string) => {
        setItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    const isInWishlist = (productId: string) => {
        return items.some(item => item.id === productId);
    };

    const clearWishlist = () => {
        setItems([]);
    };

    const totalItems = items.length;

    return (
        <WishlistContext.Provider value={{
            items,
            addToWishlist,
            removeFromWishlist,
            isInWishlist,
            clearWishlist,
            totalItems
        }}>
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
}
