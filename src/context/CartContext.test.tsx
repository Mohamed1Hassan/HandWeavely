import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { CartProvider, useCart } from './CartContext';
import { CartItem } from '@/types';
import { renderHook } from '@testing-library/react';

// Mock localStorage
const localStorageMock = (() => {
    let store: Record<string, string> = {};
    return {
        getItem: (key: string) => store[key] || null,
        setItem: (key: string, value: string) => {
            store[key] = value.toString();
        },
        clear: () => {
            store = {};
        }
    };
})();

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock
});

describe('CartContext', () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it('provides initial empty cart', () => {
        const { result } = renderHook(() => useCart(), { wrapper: CartProvider });
        expect(result.current.items).toEqual([]);
        expect(result.current.totalItems).toBe(0);
    });

    it('adds item to cart', () => {
        const { result } = renderHook(() => useCart(), { wrapper: CartProvider });

        const item: CartItem = {
            id: '1',
            title: 'Test Product',
            price: 100,
            image: '/test.jpg',
            category: 'Modern',
            dimensions: 'M',
            material: 'Wool',
            quantity: 1,
            size: 'M'
        };

        act(() => {
            result.current.addToCart(item);
        });

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0]).toEqual(item);
        expect(result.current.totalItems).toBe(1);
    });

    it('increases quantity if item exists', () => {
        const { result } = renderHook(() => useCart(), { wrapper: CartProvider });

        const item: CartItem = {
            id: '1',
            title: 'Test Product',
            price: 100,
            image: '/test.jpg',
            category: 'Modern',
            dimensions: 'M',
            material: 'Wool',
            quantity: 1,
            size: 'M'
        };

        act(() => {
            result.current.addToCart(item);
        });

        act(() => {
            result.current.addToCart(item);
        });

        expect(result.current.items).toHaveLength(1);
        expect(result.current.items[0].quantity).toBe(2);
        expect(result.current.totalItems).toBe(2);
    });

    it('removes item from cart', () => {
        const { result } = renderHook(() => useCart(), { wrapper: CartProvider });

        const item: CartItem = {
            id: '1',
            title: 'Test Product',
            price: 100,
            image: '/test.jpg',
            category: 'Modern',
            dimensions: 'M',
            material: 'Wool',
            quantity: 1,
            size: 'M'
        };

        act(() => {
            result.current.addToCart(item);
        });

        act(() => {
            result.current.removeFromCart('1', 'M');
        });

        expect(result.current.items).toHaveLength(0);
    });
});
