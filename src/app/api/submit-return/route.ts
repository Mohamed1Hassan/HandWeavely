import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { auth } from '@clerk/nextjs/server';
import { backendClient } from '@/sanity/lib/backendClient';
import { checkRateLimit } from '@/lib/rateLimit';

interface SubmitReturnRequest {
    orderNumber: string;
    reason: string;
    description?: string;
}

export async function POST(req: Request) {
    // ── Auth check — must be signed in ───────────────────────────────────────
    const { userId } = await auth();
    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    // ── Rate limit: 3 return requests per hour per user ───────────────────────
    if (!(await checkRateLimit(`return:${userId}`, 3, 3_600_000))) {
        return NextResponse.json(
            { error: 'Too many requests. Please wait before submitting another return.' },
            { status: 429 }
        );
    }

    try {
        const body = (await req.json()) as SubmitReturnRequest;
        const { orderNumber, reason, description } = body;

        if (!orderNumber?.trim() || !reason?.trim()) {
            return NextResponse.json({ error: 'Order number and reason are required.' }, { status: 400 });
        }

        // ── Verify order belongs to this user ─────────────────────────────────
        const order = await backendClient.fetch(
            `*[_type == "order" && orderNumber == $orderNumber && status in ["paid", "processing", "shipped", "delivered"]][0] {
                _id, customerName, email, status
            }`,
            { orderNumber: orderNumber.trim() }
        );

        if (!order) {
            return NextResponse.json({
                error: 'Order not found or not eligible for return.',
            }, { status: 404 });
        }

        // ── Check for existing pending return ─────────────────────────────────
        const existingReturn = await backendClient.fetch(
            `*[_type == "returnRequest" && orderNumber == $orderNumber && status in ["pending", "approved"]][0]._id`,
            { orderNumber: orderNumber.trim() }
        );

        if (existingReturn) {
            return NextResponse.json({
                error: 'A return request for this order is already in progress.',
            }, { status: 409 });
        }

        // ── Create return request in Sanity ───────────────────────────────────
        const returnDoc = await backendClient.create({
            _type: 'returnRequest',
            orderNumber: orderNumber.trim(),
            customerName: order.customerName,
            customerEmail: order.email,
            reason,
            description: description?.trim() ?? '',
            status: 'pending',
            submittedAt: new Date().toISOString(),
        });

        return NextResponse.json({
            success: true,
            returnId: returnDoc._id,
            message: 'Your return request has been submitted. We will review it within 2-3 business days.',
        });
    } catch (error) {
        console.error('submit-return error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
