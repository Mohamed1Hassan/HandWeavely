import { SanityImageSource } from '@sanity/image-url'

export interface SanityProduct {
    _id: string;
    title: string;
    price: number;
    mainImage: SanityImageSource;
    category: string;
    dimensions?: string;
    material?: string;
    description?: string;
    discountPrice?: number;
    slug?: string;
    imageAlt?: string;
}

export interface Product {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
    dimensions: string;
    material: string;
    description?: string;
    discountPrice?: number;
    slug?: string;
    imageAlt?: string;
}

export interface Review {
    _id: string;
    rating: number;
    comment: string;
    userName: string;
    createdAt: string;
}

export interface OrderItem {
    product: Product;
    quantity: number;
    size?: string;
}

export interface Order {
    _id: string;
    orderNumber: string;
    customerName?: string;
    email?: string;
    totalPrice: number;
    status: 'draft' | 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    orderDate: string;
    items: OrderItem[];
}

export interface OrderStatus {
    orderNumber: string;
    status: string;
    orderDate: string;
}

export interface CartItem extends Product {
    quantity: number;
    size?: string;
}

export interface UserAddress {
    _id?: string;
    type: 'home' | 'office' | 'other';
    isDefault: boolean;
    name: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    phone: string;
}

export interface SanityOrderItem {
    quantity: number;
    size?: string;
    product?: {
        _id: string;
        title: string;
        price: number;
        mainImage: SanityImageSource;
        description?: string;
        category?: string;
        dimensions?: string;
        material?: string;
    };
}

export interface SanityOrder {
    _id: string;
    orderNumber: string;
    status: 'draft' | 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    orderDate: string;
    totalPrice: number;
    customerName?: string;
    email?: string;
    items: SanityOrderItem[];
}
