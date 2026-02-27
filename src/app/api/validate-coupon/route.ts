import { NextResponse } from 'next/server';
import { backendClient } from '@/sanity/lib/backendClient';

interface ValidateCouponRequest {
    code: string;
    subtotal: number;
}

export async function POST(req: Request) {
    try {
        const { code, subtotal } = (await req.json()) as ValidateCouponRequest;

        if (!code || typeof subtotal !== 'number') {
            return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
        }

        // Fetch coupon from Sanity (case-insensitive match)
        const coupon = await backendClient.fetch(
            `*[_type == "coupon" && code == $code && isActive == true][0] {
                _id, code, discountType, discountValue,
                minimumOrderValue, expiresAt, usageLimit, usedCount
            }`,
            { code: code.toUpperCase().trim() }
        );

        if (!coupon) {
            return NextResponse.json({ error: 'Invalid or inactive coupon code.' }, { status: 404 });
        }

        // ── Check expiry ──────────────────────────────────────────────────────
        if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
            return NextResponse.json({ error: 'This coupon has expired.' }, { status: 400 });
        }

        // ── Check usage limit ─────────────────────────────────────────────────
        if (coupon.usageLimit !== null && coupon.usageLimit !== undefined) {
            if ((coupon.usedCount ?? 0) >= coupon.usageLimit) {
                return NextResponse.json({ error: 'This coupon has reached its usage limit.' }, { status: 400 });
            }
        }

        // ── Check minimum order value ─────────────────────────────────────────
        const minOrder = coupon.minimumOrderValue ?? 0;
        if (subtotal < minOrder) {
            return NextResponse.json({
                error: `This coupon requires a minimum order of $${minOrder}.`,
            }, { status: 400 });
        }

        // ── Calculate discount ────────────────────────────────────────────────
        let discountAmount = 0;
        if (coupon.discountType === 'percentage') {
            discountAmount = (subtotal * coupon.discountValue) / 100;
        } else {
            discountAmount = Math.min(coupon.discountValue, subtotal); // can't exceed subtotal
        }

        const newSubtotal = Math.max(0, subtotal - discountAmount);

        return NextResponse.json({
            valid: true,
            couponId: coupon._id,
            code: coupon.code,
            discountType: coupon.discountType,
            discountValue: coupon.discountValue,
            discountAmount: parseFloat(discountAmount.toFixed(2)),
            newSubtotal: parseFloat(newSubtotal.toFixed(2)),
            message: coupon.discountType === 'percentage'
                ? `${coupon.discountValue}% discount applied!`
                : `$${coupon.discountValue} discount applied!`,
        });
    } catch (error) {
        console.error('validate-coupon error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
