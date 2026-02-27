import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CartProvider } from '@/context/CartContext';
import CartPage from './page';

// Mock dependencies
jest.mock('@/components/Header', () => () => <div data-testid="header" />);
jest.mock('@/components/Footer', () => () => <div data-testid="footer" />);
jest.mock('@/components/CartItem', () => ({ id, title, price, quantity, onUpdateQuantity, onRemove }: any) => (
    <div data-testid={`cart-item-${id}`}>
        <span>{title}</span>
        <span>{price}</span>
        <button data-testid={`remove-${id}`} onClick={onRemove}>Remove</button>
        <input
            data-testid={`qty-${id}`}
            value={quantity}
            onChange={(e) => onUpdateQuantity(parseInt(e.target.value))}
        />
    </div>
));

const mockProduct = {
    id: '1',
    title: 'Test Rug',
    price: 1000,
    image: '/test.jpg',
    category: 'Vintage',
    dimensions: '8x10',
    material: 'Wool',
    description: 'Test'
};

describe('Cart Integration', () => {
    beforeEach(() => {
        localStorage.clear();
        jest.clearAllMocks();
    });

    it('shows empty cart message initially', () => {
        render(
            <CartProvider>
                <CartPage />
            </CartProvider>
        );
        expect(screen.getByText(/Your cart is currently empty/i)).toBeInTheDocument();
    });

    it('displays items added to cart', async () => {
        // Pre-fill localStorage to simulate items in cart
        const cartItem = { ...mockProduct, quantity: 2 };
        localStorage.setItem('handweavely_cart', JSON.stringify([cartItem]));

        render(
            <CartProvider>
                <CartPage />
            </CartProvider>
        );

        await waitFor(() => {
            expect(screen.getByTestId('cart-item-1')).toBeInTheDocument();
            expect(screen.getByText('Test Rug')).toBeInTheDocument();
        });
    });

    it('removes item from cart when remove button is clicked', async () => {
        const cartItem = { ...mockProduct, quantity: 1 };
        localStorage.setItem('handweavely_cart', JSON.stringify([cartItem]));

        render(
            <CartProvider>
                <CartPage />
            </CartProvider>
        );

        const removeBtn = await screen.findByTestId('remove-1');
        fireEvent.click(removeBtn);

        await waitFor(() => {
            expect(screen.queryByTestId('cart-item-1')).not.toBeInTheDocument();
            expect(screen.getByText(/Your cart is currently empty/i)).toBeInTheDocument();
        });
    });

    it('updates item quantity correctly', async () => {
        const cartItem = { ...mockProduct, quantity: 1 };
        localStorage.setItem('handweavely_cart', JSON.stringify([cartItem]));

        render(
            <CartProvider>
                <CartPage />
            </CartProvider>
        );

        const qtyInput = await screen.findByTestId('qty-1');
        fireEvent.change(qtyInput, { target: { value: '3' } });

        await waitFor(() => {
            expect(qtyInput).toHaveValue('3');
        });
    });
});
