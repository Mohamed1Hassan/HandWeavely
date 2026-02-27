import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { backendClient } from '@/sanity/lib/backendClient';
import { checkRateLimit } from '@/lib/rateLimit';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2025-12-15.clover',
});

interface CartItem {
    id: string;
    quantity: number;
    size?: string;
}

interface PaymentIntentRequest {
    items: CartItem[];
    shippingAddress?: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        country: string;
        zipCode: string;
        phone: string;
        email?: string;
    };
}

export async function POST(req: Request) {
    // ── Rate Limiting ──────────────────────────────────────────────────────────
    const ip = headers().get('x-forwarded-for') ?? 'unknown';
    if (!(await checkRateLimit(`payment:${ip}`, 5, 60_000))) {
        return NextResponse.json(
            { error: 'Too many requests. Please try again in a minute.' },
            { status: 429 }
        );
    }

    try {
        const body = (await req.json()) as PaymentIntentRequest;
        const { items, shippingAddress } = body;

        if (!Array.isArray(items) || items.length === 0) {
            return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 });
        }

        // ── Step 1: Fetch authoritative prices from Sanity ─────────────────────
        // NEVER trust client-supplied prices — fetch from DB to prevent manipulation
        const productIds = items.map((item) => item.id);
        const sanityProducts: { _id: string; title: string; price: number; discountPrice?: number; stock: number }[] =
            await backendClient.fetch(
                `*[_type == "product" && _id in $productIds] { _id, title, price, discountPrice, stock }`,
                { productIds }
            );

        // ── Step 2: Validate stock and build server-side line items ────────────
        const outOfStockItems: string[] = [];
        const lineItems: Array<{ id: string; title: string; price: number; quantity: number; size?: string }> = [];

        for (const cartItem of items) {
            const product = sanityProducts.find((p) => p._id === cartItem.id);

            if (!product) {
                outOfStockItems.push(`Product not found (${cartItem.id})`);
                continue;
            }
            if (product.stock < cartItem.quantity) {
                outOfStockItems.push(`${product.title} (only ${product.stock} left in stock)`);
                continue;
            }

            lineItems.push({
                id: product._id,
                title: product.title,
                price: product.discountPrice ?? product.price,   // ← apply discount if available
                quantity: cartItem.quantity,
                size: cartItem.size,
            });
        }

        if (outOfStockItems.length > 0) {
            return NextResponse.json(
                { error: `Some items are out of stock: ${outOfStockItems.join(', ')}` },
                { status: 400 }
            );
        }

        // ── Step 3: Calculate total on the server ──────────────────────────────
        const subtotal = lineItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const shipping = subtotal > 2000 ? 0 : 50;
        const tax = subtotal * 0.1;
        const total = Math.round((subtotal + shipping + tax) * 100); // Stripe expects cents

        const customerName = shippingAddress
            ? `${shippingAddress.firstName} ${shippingAddress.lastName}`
            : 'Guest';
        const email = shippingAddress?.email ?? '';
        const totalPrice = subtotal + shipping + tax;

        // ── Step 4: Create a Draft Order in Sanity ─────────────────────────────
        // Avoids storing large JSON in Stripe metadata (500-char limit per value).
        // The webhook will promote this to 'paid' once payment succeeds.
        const draftOrder = await backendClient.create({
            _type: 'order',
            status: 'draft',
            customerName,
            email,
            shippingAddress: shippingAddress ? {
                firstName: shippingAddress.firstName,
                lastName: shippingAddress.lastName,
                address: shippingAddress.address,
                city: shippingAddress.city,
                country: shippingAddress.country,
                zipCode: shippingAddress.zipCode,
                phone: shippingAddress.phone,
            } : undefined,
            totalPrice,
            orderDate: new Date().toISOString(),
            items: lineItems.map((item) => ({
                _type: 'object',
                _key: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                product: { _type: 'reference', _ref: item.id },
                quantity: item.quantity,
                size: item.size ?? '',
            })),
        });

        // ── Step 5: Create PaymentIntent with only the draftOrderId ───────────
        // Keeps metadata small and avoids the 500-char-per-value Stripe limit.
        const paymentIntent = await stripe.paymentIntents.create({
            amount: total,
            currency: 'usd',
            automatic_payment_methods: { enabled: true },
            metadata: {
                draftOrderId: draftOrder._id,
                customerName,
                email,
                totalPrice: totalPrice.toFixed(2),
            },
        });

        return NextResponse.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        console.error('create-payment-intent error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
