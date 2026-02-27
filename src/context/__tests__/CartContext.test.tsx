import React from 'react';
import { render, act } from '@testing-library/react';
import { CartProvider, useCart } from '../CartContext';
import { CartItem } from '@/types';

// Mock localStorage
const localStorageMock = (() => {
    let store: Record<string, string> = {};
    return {
        getItem: (key: string) => store[key] || null,
        setItem: (key: string, value: string) => { store[key] = value.toString(); },
        clear: () => { store = {}; },
        removeItem: (key: string) => { delete store[key]; }
    };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

const TestComponent = ({ onCartAction }: { onCartAction: (cart: any) => void }) => {
    const cart = useCart();
    React.useEffect(() => {
        onCartAction(cart);
    }, [cart, onCartAction]);
    return null;
};

describe('CartContext', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    const mockItem: CartItem = {
        id: '1',
        title: 'Test Rug',
        price: 100,
        image: '',
        category: 'Test',
        dimensions: '1x1',
        material: 'Wool',
        quantity: 1,
        size: 'Medium'
    };

    it('should add an item to the cart', () => {
        let cart: any;
        render(
            <CartProvider>
                <TestComponent onCartAction={(c) => { cart = c; }} />
            </CartProvider>
        );

        act(() => {
            cart.addToCart(mockItem);
        });

        expect(cart.items).toHaveLength(1);
        expect(cart.items[0].id).toBe('1');
    });

    it('should distinguish items by size (composite key)', () => {
        let cart: any;
        render(
            <CartProvider>
                <TestComponent onCartAction={(c) => { cart = c; }} />
            </CartProvider>
        );

        act(() => {
            cart.addToCart(mockItem);
            cart.addToCart({ ...mockItem, size: 'Large' });
        });

        expect(cart.items).toHaveLength(2);
        expect(cart.items[0].size).toBe('Medium');
        expect(cart.items[1].size).toBe('Large');
    });

    it('should update quantity if the same item and size are added', () => {
        let cart: any;
        render(
            <CartProvider>
                <TestComponent onCartAction={(c) => { cart = c; }} />
            </CartProvider>
        );

        act(() => {
            cart.addToCart(mockItem);
            cart.addToCart(mockItem);
        });

        expect(cart.items).toHaveLength(1);
        expect(cart.items[0].quantity).toBe(2);
    });

    it('should remove an item by id and size', () => {
        let cart: any;
        render(
            <CartProvider>
                <TestComponent onCartAction={(c) => { cart = c; }} />
            </CartProvider>
        );

        act(() => {
            cart.addToCart(mockItem);
            cart.addToCart({ ...mockItem, size: 'Large' });
            cart.removeFromCart('1', 'Medium');
        });

        expect(cart.items).toHaveLength(1);
        expect(cart.items[0].size).toBe('Large');
    });
});
