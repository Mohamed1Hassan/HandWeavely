import { getProducts, getProductById, searchProducts, getOrderStatus, getReviews, getRelatedProducts } from './sanityQueries';

// Mock the Sanity client
jest.mock('@/sanity/lib/client', () => ({
    client: {
        fetch: jest.fn(),
    },
}));

// Mock the image builder
jest.mock('@/sanity/lib/image', () => ({
    urlFor: jest.fn().mockReturnValue({
        url: jest.fn().mockReturnValue('https://example.com/image.jpg'),
    }),
}));

import { client } from '@/sanity/lib/client';

describe('Sanity Queries', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    const mockSanityProduct = {
        _id: '1',
        title: 'Test Product',
        price: 100,
        mainImage: { asset: { _ref: 'image-1' } },
        category: 'Test Category',
        dimensions: '10x10',
        material: 'Wool',
        description: 'Test Description',
    };

    describe('getProducts', () => {
        it('should fetch and map products correctly', async () => {
            (client.fetch as jest.Mock).mockResolvedValue([mockSanityProduct]);

            const products = await getProducts();

            expect(client.fetch).toHaveBeenCalledTimes(1);
            expect(products).toHaveLength(1);
            expect(products[0]).toEqual({
                id: '1',
                title: 'Test Product',
                price: 100,
                discountPrice: undefined,
                slug: undefined,
                image: 'https://example.com/image.jpg',
                imageAlt: 'Test Product',
                category: 'Test Category',
                dimensions: '10x10',
                material: 'Wool',
                description: 'Test Description',
            });
        });

        it('should handle empty results', async () => {
            (client.fetch as jest.Mock).mockResolvedValue([]);
            const products = await getProducts();
            expect(products).toHaveLength(0);
        });
    });

    describe('getProductById', () => {
        it('should fetch a single product by ID', async () => {
            (client.fetch as jest.Mock).mockResolvedValue(mockSanityProduct);

            const product = await getProductById('1');

            expect(client.fetch).toHaveBeenCalledWith(expect.stringContaining('_id == $id'), { id: '1' });
            expect(product).toEqual({
                id: '1',
                title: 'Test Product',
                price: 100,
                discountPrice: undefined,
                slug: undefined,
                image: 'https://example.com/image.jpg',
                imageAlt: 'Test Product',
                category: 'Test Category',
                dimensions: '10x10',
                material: 'Wool',
                description: 'Test Description',
            });
        });

        it('should return null if product not found', async () => {
            (client.fetch as jest.Mock).mockResolvedValue(null);
            const product = await getProductById('999');
            expect(product).toBeNull();
        });
    });

    describe('searchProducts', () => {
        it('should return matching products for a query', async () => {
            (client.fetch as jest.Mock).mockResolvedValue([mockSanityProduct]);

            const products = await searchProducts('Test');

            expect(client.fetch).toHaveBeenCalledWith(expect.stringContaining('title match $query'), { query: 'Test' });
            expect(products).toHaveLength(1);
            expect(products[0].title).toBe('Test Product');
        });

        it('should return empty array for empty query', async () => {
            const products = await searchProducts('');
            expect(client.fetch).not.toHaveBeenCalled();
            expect(products).toEqual([]);
        });
    });

    describe('getOrderStatus', () => {
        it('should fetch order status', async () => {
            const mockOrder = { orderNumber: '123', status: 'shipped', orderDate: '2023-01-01' };
            (client.fetch as jest.Mock).mockResolvedValue(mockOrder);

            const result = await getOrderStatus('123', 'test@example.com');

            expect(client.fetch).toHaveBeenCalledWith(expect.stringContaining('orderNumber == $orderId'), { orderId: '123', email: 'test@example.com' });
            expect(result).toEqual(mockOrder);
        });

        it('should return null if order not found', async () => {
            (client.fetch as jest.Mock).mockResolvedValue(null);
            const result = await getOrderStatus('999', 'none@example.com');
            expect(result).toBeNull();
        });
    });

    describe('getReviews', () => {
        it('should fetch reviews for a product', async () => {
            const mockReview = { _id: 'r1', rating: 5, comment: 'Great', userName: 'User', createdAt: '2023-01-01' };
            (client.fetch as jest.Mock).mockResolvedValue([mockReview]);

            const reviews = await getReviews('1');

            expect(client.fetch).toHaveBeenCalledWith(expect.stringContaining('product._ref == $productId'), { productId: '1' });
            expect(reviews).toHaveLength(1);
            expect(reviews[0]).toEqual(mockReview);
        });
    });

    describe('getRelatedProducts', () => {
        it('should fetch related products excluding current one', async () => {
            (client.fetch as jest.Mock).mockResolvedValue([mockSanityProduct]);

            const products = await getRelatedProducts('Wool', '2');

            expect(client.fetch).toHaveBeenCalledWith(expect.stringContaining('_id != $currentProductId'), { category: 'Wool', currentProductId: '2', material: '' });
            expect(products).toHaveLength(1);
        });
    });
});
