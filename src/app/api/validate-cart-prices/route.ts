import { NextResponse } from 'next/server';
import { backendClient } from '@/sanity/lib/backendClient';

interface PriceCheckRequest {
    items: { id: string; price: number }[];
}

export async function POST(req: Request) {
    try {
        const { items } = (await req.json()) as PriceCheckRequest;

        if (!Array.isArray(items)) {
            return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
        }

        const productIds = items.map((item) => item.id);
        const sanityProducts: { _id: string; price: number; discountPrice?: number }[] =
            await backendClient.fetch(
                `*[_type == "product" && _id in $productIds] { _id, price, discountPrice }`,
                { productIds }
            );

        const updates = items.map((item) => {
            const product = sanityProducts.find((p) => p._id === item.id);
            if (!product) return null;

            const currentPrice = product.discountPrice ?? product.price;
            if (currentPrice !== item.price) {
                return {
                    id: item.id,
                    oldPrice: item.price,
                    newPrice: currentPrice,
                };
            }
            return null;
        }).filter(Boolean);

        return NextResponse.json({ updates });
    } catch (error) {
        console.error('Price validation error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
