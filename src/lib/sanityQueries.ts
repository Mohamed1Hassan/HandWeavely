import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { SanityProduct, Product, Review, OrderStatus, Order, UserAddress, SanityOrder, SanityOrderItem } from "@/types";

import { SanityImageSource } from '@sanity/image-url'

export async function getProducts(page = 1, limit = 20): Promise<Product[]> {
    const start = (page - 1) * limit;
    const end = start + limit;

    const query = `*[_type == "product"] | order(_createdAt desc) [${start}...${end}] {
    _id,
    title,
    "slug": slug.current,
    price,
    discountPrice,
    "mainImage": mainImage {
        asset,
        alt
    },
    category,
    dimensions,
    material,
    description
  }`;

    const sanityProducts: SanityProduct[] = await client.fetch(query, {}, {
        next: { revalidate: 60 }
    });

    // Map Sanity data to our App's Product interface
    return sanityProducts.map((p) => ({
        id: p._id,
        title: p.title,
        slug: p.slug,
        price: p.price,
        discountPrice: p.discountPrice,
        image: p.mainImage ? urlFor(p.mainImage).url() : '/assets/collection_oushak_light.jpg',
        imageAlt: (p.mainImage as any)?.alt || p.title,
        category: p.category,
        dimensions: p.dimensions || '',
        material: p.material || '',
        description: p.description
    }));
}

const PRODUCT_FRAGMENT = `
    _id,
    title,
    "slug": slug.current,
    price,
    discountPrice,
    "mainImage": mainImage { asset, alt },
    category,
    dimensions,
    material,
    description
`;

export async function getFeaturedProducts(limit = 3): Promise<Product[]> {
    const query = `*[_type == "product" && isFeatured == true] | order(_createdAt desc) [0...${limit}] { ${PRODUCT_FRAGMENT} }`;
    const items: SanityProduct[] = await client.fetch(query, {}, { next: { revalidate: 60 } });
    return items.map((p) => ({
        id: p._id, title: p.title, slug: p.slug, price: p.price, discountPrice: p.discountPrice,
        image: p.mainImage ? urlFor(p.mainImage).url() : '/assets/collection_oushak_light.jpg',
        imageAlt: (p.mainImage as any)?.alt || p.title,
        category: p.category, dimensions: p.dimensions || '', material: p.material || '', description: p.description
    }));
}

export async function getNewArrivals(limit = 6): Promise<Product[]> {
    const query = `*[_type == "product" && isNewArrival == true] | order(_createdAt desc) [0...${limit}] { ${PRODUCT_FRAGMENT} }`;
    const items: SanityProduct[] = await client.fetch(query, {}, { next: { revalidate: 60 } });
    return items.map((p) => ({
        id: p._id, title: p.title, slug: p.slug, price: p.price, discountPrice: p.discountPrice,
        image: p.mainImage ? urlFor(p.mainImage).url() : '/assets/collection_oushak_light.jpg',
        imageAlt: (p.mainImage as any)?.alt || p.title,
        category: p.category, dimensions: p.dimensions || '', material: p.material || '', description: p.description
    }));
}

export async function getProductById(id: string): Promise<Product | null> {
    const query = `*[_type == "product" && (_id == $id || slug.current == $id)][0] {
        _id,
        title,
        "slug": slug.current,
        price,
        discountPrice,
        "mainImage": mainImage {
            asset,
            alt
        },
        category,
        dimensions,
        material,
        description,
        body
    }`;

    const p = await client.fetch(query, { id }, {
        next: { revalidate: 3600 } // Cache product details longer
    });

    if (!p) return null;

    return {
        id: p._id,
        title: p.title,
        slug: p.slug,
        price: p.price,
        discountPrice: p.discountPrice,
        image: p.mainImage ? urlFor(p.mainImage).url() : '',
        imageAlt: (p.mainImage as any)?.alt || p.title,
        category: p.category,
        dimensions: p.dimensions || '',
        material: p.material || '',
        description: p.description
    };
}

export interface SearchFilters {
    minPrice?: number;
    maxPrice?: number;
    materials?: string[];
    categories?: string[];
}

export async function searchProducts(query: string, filters?: SearchFilters): Promise<Product[]> {
    if (!query && (!filters || (Object.keys(filters).length === 0))) return [];

    let filterString = '';
    const params: any = { query };

    if (filters) {
        if (filters.minPrice !== undefined) {
            filterString += ` && price >= $minPrice`;
            params.minPrice = filters.minPrice;
        }
        if (filters.maxPrice !== undefined) {
            filterString += ` && price <= $maxPrice`;
            params.maxPrice = filters.maxPrice;
        }
        if (filters.materials && filters.materials.length > 0) {
            filterString += ` && material in $materials`;
            params.materials = filters.materials;
        }
        if (filters.categories && filters.categories.length > 0) {
            filterString += ` && category in $categories`;
            params.categories = filters.categories;
        }
    }

    const searchQuery = `*[_type == "product" && (
        title match $query + "*" || 
        description match $query + "*" || 
        category match $query + "*"
    ) ${filterString}] | order(_createdAt desc) {
        _id,
        title,
        "slug": slug.current,
        price,
        discountPrice,
        "mainImage": mainImage {
            asset,
            alt
        },
        category,
        dimensions,
        material,
        description
    }`;

    const sanityProducts: SanityProduct[] = await client.fetch(searchQuery, params);

    return sanityProducts.map((p) => ({
        id: p._id,
        title: p.title,
        slug: p.slug,
        price: p.price,
        discountPrice: p.discountPrice,
        image: p.mainImage ? urlFor(p.mainImage).url() : '/assets/collection_oushak_light.jpg',
        imageAlt: (p.mainImage as any)?.alt || p.title,
        category: p.category,
        dimensions: p.dimensions || '',
        material: p.material || '',
        description: p.description
    }));
}

export async function getOrderStatus(orderId: string, email: string): Promise<OrderStatus | null> {
    const query = `*[_type == "order" && orderNumber == $orderId && email == $email][0] {
        orderNumber,
        status,
        orderDate
    }`;

    const order: OrderStatus = await client.fetch(query, { orderId, email });

    return order || null;
}

// Review interface is now in @/types

export async function getReviews(productId: string): Promise<Review[]> {
    const query = `*[_type == "review" && product._ref == $productId && isApproved == true] | order(createdAt desc) {
        _id,
        rating,
        comment,
        userName,
        createdAt
    }`;

    return await client.fetch(query, { productId });
}

export async function getRelatedProducts(category: string, currentProductId: string, material?: string): Promise<Product[]> {
    // We prioritize same category AND same material, then fall back to same category.
    const query = `*[_type == "product" && category == $category && _id != $currentProductId] {
        _id,
        title,
        "slug": slug.current,
        price,
        discountPrice,
        "mainImage": mainImage {
            asset,
            alt
        },
        category,
        dimensions,
        material,
        description,
        "relevance": select(
            material == $material => 2,
            1
        )
    } | order(relevance desc, _createdAt desc)[0...4]`;

    const sanityProducts: SanityProduct[] = await client.fetch(query, { category, currentProductId, material: material || '' });

    return sanityProducts.map((p) => ({
        id: p._id,
        title: p.title,
        slug: p.slug,
        price: p.price,
        discountPrice: p.discountPrice,
        image: p.mainImage ? urlFor(p.mainImage).url() : '/assets/collection_oushak_light.jpg',
        imageAlt: (p.mainImage as any)?.alt || p.title,
        category: p.category,
        dimensions: p.dimensions || '',
        material: p.material || '',
        description: p.description
    }));
}

export async function getOrdersByEmail(email: string): Promise<Order[]> {
    const query = `*[_type == "order" && email == $email && status != "draft"] | order(orderDate desc) {
        _id,
        orderNumber,
        status,
        orderDate,
        totalPrice,
        items[] {
            quantity,
            size,
            product-> {
                _id,
                title,
                price,
                mainImage,
                category,
                dimensions,
                material
            }
        }
    }`;

    const orders: SanityOrder[] = await client.fetch(query, { email });

    return orders.map((o) => ({
        _id: o._id,
        orderNumber: o.orderNumber,
        status: o.status as Order['status'],
        orderDate: o.orderDate,
        totalPrice: o.totalPrice,
        items: o.items.map((item) => ({
            quantity: item.quantity,
            size: item.size,
            product: {
                id: item.product?._id || '',
                title: item.product?.title || '',
                price: item.product?.price || 0,
                image: item.product?.mainImage ? urlFor(item.product.mainImage).url() : '/assets/collection_oushak_light.jpg',
                category: item.product?.category || 'Rug',
                dimensions: item.product?.dimensions || '',
                material: item.product?.material || ''
            }
        }))
    }));
}

export async function getOrderByNumber(orderNumber: string, email: string): Promise<Order | null> {
    const query = `*[_type == "order" && orderNumber == $orderNumber && email == $email][0] {
        _id,
        orderNumber,
        status,
        orderDate,
        totalPrice,
        customerName,
        email,
        items[] {
            quantity,
            size,
            product-> {
                _id,
                title,
                price,
                mainImage,
                description,
                category,
                dimensions,
                material
            }
        }
    }`;

    const o: SanityOrder = await client.fetch(query, { orderNumber, email });

    if (!o) return null;

    return {
        _id: o._id,
        orderNumber: o.orderNumber,
        status: o.status as Order['status'],
        orderDate: o.orderDate,
        totalPrice: o.totalPrice,
        customerName: o.customerName || 'Guest',
        email: o.email || '',
        items: o.items.map((item) => ({
            quantity: item.quantity,
            size: item.size,
            product: {
                id: item.product?._id || '',
                title: item.product?.title || '',
                price: item.product?.price || 0,
                image: item.product?.mainImage ? urlFor(item.product.mainImage).url() : '/assets/collection_oushak_light.jpg',
                description: item.product?.description,
                category: item.product?.category || 'Rug',
                dimensions: item.product?.dimensions || '',
                material: item.product?.material || ''
            }
        }))
    };
}

export async function getUserAddresses(email: string): Promise<UserAddress[]> {
    const query = `*[_type == "address" && email == $email] | order(isDefault desc, _createdAt desc)`;
    return await client.fetch(query, { email });
}
