import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { backendClient } from '@/sanity/lib/backendClient';
import { sendOrderConfirmationEmail } from '@/lib/email';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2025-12-15.clover',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
    if (!webhookSecret) {
        console.error('STRIPE_WEBHOOK_SECRET is not set.');
        return new NextResponse('Webhook secret not set', { status: 500 });
    }

    const body = await req.text();
    const signature = headers().get('stripe-signature') as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        console.error(`Webhook signature verification failed: ${message}`);
        return new NextResponse(`Webhook Error: ${message}`, { status: 400 });
    }

    // ── Handle successful payment ──────────────────────────────────────────────
    if (event.type === 'payment_intent.succeeded') {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const meta = paymentIntent.metadata;
        const draftOrderId = meta.draftOrderId;

        console.log(`PaymentIntent ${paymentIntent.id} succeeded — processing draft order ${draftOrderId}.`);

        if (!draftOrderId) {
            console.error('No draftOrderId in PaymentIntent metadata.');
            return new NextResponse('Missing draftOrderId', { status: 400 });
        }

        // ── Step 1: Fetch the draft order from Sanity ─────────────────────────
        const draftOrder = await backendClient.fetch(
            `*[_type == "order" && _id == $id && status == "draft"][0] {
                _id, items[]{ product->{ _id, stock }, quantity }
            }`,
            { id: draftOrderId }
        );

        if (!draftOrder) {
            console.error(`Draft order ${draftOrderId} not found or already processed.`);
            // Return 200 so Stripe doesn't retry — could be a duplicate webhook
            return NextResponse.json({ received: true });
        }

        // ── Step 2: Promote draft → paid + record stripe ID ──────────────────
        await backendClient.patch(draftOrderId).set({
            status: 'paid',
            orderNumber: paymentIntent.id,
            stripePaymentIntentId: paymentIntent.id,
        }).commit();

        console.log(`Order ${draftOrderId} promoted to "paid".`);

        // ── Step 3: Decrement stock in a single batched transaction ───────────
        const transaction = backendClient.transaction();

        for (const item of draftOrder.items ?? []) {
            const product = item.product;
            if (product && typeof product.stock === 'number') {
                const newStock = Math.max(0, product.stock - item.quantity);
                transaction.patch(product._id, (p: any) => p.set({ stock: newStock }));
            }
        }

        await transaction.commit();
        console.log(`Stock decremented for ${draftOrder.items?.length ?? 0} product(s).`);

        // ── Step 4: Send order confirmation email ─────────────────────────────
        if (meta.email) {
            // Re-fetch order details for the email
            const orderForEmail = await backendClient.fetch(
                `*[_type == "order" && _id == $id][0] {
                    orderNumber, customerName, totalPrice,
                    items[]{ quantity, product->{ title, price } }
                }`,
                { id: draftOrderId }
            );

            if (orderForEmail) {
                await sendOrderConfirmationEmail(meta.email, {
                    orderNumber: paymentIntent.id,
                    customerName: orderForEmail.customerName ?? 'Guest',
                    totalPrice: orderForEmail.totalPrice,
                    items: (orderForEmail.items ?? []).map((i: any) => ({
                        title: i.product?.title ?? 'Item',
                        quantity: i.quantity,
                        price: i.product?.price ?? 0,
                    })),
                });
                console.log(`Confirmation email sent to ${meta.email}.`);
            }
        }
    }

    return NextResponse.json({ received: true });
}
