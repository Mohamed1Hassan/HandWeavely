'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { submitReview } from '@/app/actions';
import { useToast } from '@/context/ToastContext';

export default function ReviewForm({ productId }: { productId: string }) {
    const [rating, setRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { showToast } = useToast();

    const handleSubmit = async (formData: FormData) => {
        if (rating === 0) {
            showToast('Please select a rating', 'error');
            return;
        }

        setIsSubmitting(true);
        formData.append('productId', productId);
        formData.append('rating', rating.toString());

        try {
            const result = await submitReview(formData);
            if (result.success) {
                showToast(result.message, 'success');
                setRating(0);
                // Ideally reset form fields here but using native form submission reloads or we need a ref
                (document.getElementById('review-form') as HTMLFormElement)?.reset();
            } else {
                showToast(result.message, 'error');
            }
        } catch (error) {
            showToast('Something went wrong', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form id="review-form" action={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-serif text-xl text-primary mb-4">Write a Review</h3>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-primary mb-1">Rating</label>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onMouseEnter={() => setHoveredRating(star)}
                                onMouseLeave={() => setHoveredRating(0)}
                                onClick={() => setRating(star)}
                                className="focus:outline-none transition-transform hover:scale-110"
                            >
                                <Star
                                    className={`w-6 h-6 ${star <= (hoveredRating || rating)
                                            ? 'fill-terracotta text-terracotta'
                                            : 'text-gray-300'
                                        }`}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-primary mb-1">Name</label>
                        <input
                            type="text"
                            name="userName"
                            required
                            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-terracotta text-sm"
                            placeholder="Your name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-primary mb-1">Email (Optional)</label>
                        <input
                            type="email"
                            name="userEmail"
                            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-terracotta text-sm"
                            placeholder="Your email"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-primary mb-1">Review</label>
                    <textarea
                        name="comment"
                        required
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-terracotta text-sm"
                        placeholder="Share your thoughts about this product..."
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2 bg-primary text-white text-sm font-medium rounded hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
            </div>
        </form>
    );
}
