import { useRouter, useSearchParams } from 'next/navigation';
import { Product } from '@/types';
import { useMemo } from 'react';

export function useProductFilters(initialProducts: Product[]) {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Get current filters from URL
    const category = searchParams.get('category') || 'All';
    const material = searchParams.get('material') || 'All';
    const sort = searchParams.get('sort') || 'Newest';
    const minPrice = Number(searchParams.get('minPrice')) || 0;
    const maxPrice = Number(searchParams.get('maxPrice')) || 10000;
    const dimensions = searchParams.get('dimensions') || 'All';

    const setFilter = (key: string, value: string | number) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value === 'All' || (key === 'minPrice' && value === 0) || (key === 'maxPrice' && value === 10000)) {
            params.delete(key);
        } else {
            params.set(key, String(value));
        }

        // Reset page to 1 if we had pagination (future proofing)
        router.push(`/collections?${params.toString()}`, { scroll: false });
    };

    const filteredProducts = useMemo(() => {
        let result = [...initialProducts];

        // 1. Filter by Category
        if (category !== 'All') {
            result = result.filter(p => p.category === category);
        }

        // 2. Filter by Material
        if (material !== 'All') {
            result = result.filter(p => p.material === material);
        }

        // 3. Filter by Price Range
        result = result.filter(p => p.price >= minPrice && p.price <= maxPrice);

        // 4. Filter by Dimensions (Partial match)
        if (dimensions !== 'All') {
            result = result.filter(p => p.dimensions?.includes(dimensions));
        }

        // 5. Sort
        if (sort === 'Price: Low to High') {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === 'Price: High to Low') {
            result.sort((a, b) => b.price - a.price);
        }
        // 'Newest' logic would go here if we had date data, currently default order

        return result;
    }, [category, material, sort, minPrice, maxPrice, dimensions, initialProducts]);

    return {
        products: filteredProducts,
        filters: { category, material, sort, minPrice, maxPrice, dimensions },
        setFilter,
        count: filteredProducts.length
    };
}
