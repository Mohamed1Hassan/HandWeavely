'use server';

import { client } from "@/sanity/lib/client";
import { revalidatePath } from "next/cache";
import { currentUser } from "@clerk/nextjs/server";


import { z } from "zod";
import { checkRateLimit } from "@/lib/rateLimit";

const ReviewSchema = z.object({
    productId: z.string().min(1, "Product ID is required"),
    rating: z.number().min(1).max(5),
    comment: z.string().min(3, "Comment must be at least 3 characters"),
    userName: z.string().min(2, "Name must be at least 2 characters"),
    userEmail: z.string().email("Invalid email address"),
});

export async function submitReview(formData: FormData) {
    const user = await currentUser();

    if (!user) {
        return {
            success: false,
            message: 'You must be logged in to submit a review.',
        };
    }

    // Rate limit: 3 reviews per minute per user
    if (!(await checkRateLimit(`review:${user.id}`, 3, 60_000))) {
        return {
            success: false,
            message: 'Too many requests. Please wait a moment before submitting again.',
        };
    }

    const rawData = {
        productId: formData.get('productId'),
        rating: Number(formData.get('rating')),
        comment: formData.get('comment'),
        userName: user.firstName || user.fullName || 'Anonymous', // Use verified name from Clerk
        userEmail: user.emailAddresses[0]?.emailAddress, // Use verified email
    };

    const validationResult = ReviewSchema.safeParse(rawData);

    if (!validationResult.success) {
        return {
            success: false,
            message: 'Validation failed',
            errors: validationResult.error.flatten().fieldErrors
        };
    }

    const { productId, rating, comment, userName, userEmail } = validationResult.data;

    // ── Purchase Verification ────────────────────────────────────────────────
    const verifiedPurchase = await client.fetch(
        `*[_type == "order" && email == $userEmail && status == "paid" && items[].product._ref match $productId][0]`,
        { userEmail, productId }
    );

    if (!verifiedPurchase) {
        return {
            success: false,
            message: 'Only verified purchasers can submit a review for this product.'
        };
    }

    try {
        await client.create({
            _type: 'review',
            product: {
                _type: 'reference',
                _ref: productId,
            },
            rating,
            comment,
            userName,
            userEmail,
            createdAt: new Date().toISOString(),
            isApproved: false, // require manual approval
        });

        revalidatePath('/[locale]/product/[slug]', 'page');
        return { success: true, message: 'Review submitted successfully! It will appear after approval.' };
    } catch (error) {
        console.error('Failed to submit review:', error);
        return { success: false, message: 'Failed to submit review. Please try again.' };
    }
}
