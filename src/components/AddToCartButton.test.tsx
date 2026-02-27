import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddToCartButton from './AddToCartButton';
import { Product } from '@/types';

// Mock hooks
const mockAddToCart = jest.fn();
const mockShowToast = jest.fn();

jest.mock('@/context/CartContext', () => ({
    useCart: () => ({
        addToCart: mockAddToCart,
    }),
}));

jest.mock('@/context/ToastContext', () => ({
    useToast: () => ({
        showToast: mockShowToast,
    }),
}));

const mockProduct: Product = {
    id: '1',
    title: 'Test Rug',
    price: 500,
    image: '/rug.jpg',
    category: 'Modern',
    dimensions: '5x8',
    material: 'Wool',
    description: 'A nice rug'
};

describe('AddToCartButton', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        render(<AddToCartButton product={mockProduct} />);
        expect(screen.getByText('Add to Cart')).toBeInTheDocument();
    });

    it('calls addToCart and showToast on click', () => {
        render(<AddToCartButton product={mockProduct} />);

        fireEvent.click(screen.getByRole('button'));

        expect(mockAddToCart).toHaveBeenCalledWith({
            id: mockProduct.id,
            title: mockProduct.title,
            price: mockProduct.price,
            image: mockProduct.image,
            category: mockProduct.category,
            dimensions: mockProduct.dimensions,
            material: mockProduct.material,
            quantity: 1,
            size: mockProduct.dimensions
        });

        expect(mockShowToast).toHaveBeenCalledWith(expect.stringContaining('Added Test Rug to cart'));
    });
});
