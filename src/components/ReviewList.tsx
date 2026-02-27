import React from 'react';
import { Star } from 'lucide-react';
import { Review } from '@/types';

export default function ReviewList({ reviews }: { reviews: Review[] }) {
    if (reviews.length === 0) {
        return (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                <p className="text-primary/60">No reviews yet. Be the first to review this product!</p>
            </div>
        );
    }

    const averageRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4 p-4 bg-terracotta/5 rounded-lg">
                <div className="text-4xl font-serif text-terracotta font-bold">{averageRating.toFixed(1)}</div>
                <div className="space-y-1">
                    <div className="flex text-terracotta">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className={`w-5 h-5 ${star <= Math.round(averageRating) ? 'fill-current' : 'text-gray-300'}`}
                            />
                        ))}
                    </div>
                    <p className="text-sm text-primary/70">{reviews.length} Review{reviews.length !== 1 ? 's' : ''}</p>
                </div>
            </div>

            <div className="space-y-6">
                {reviews.map((review) => (
                    <div key={review._id} className="border-b border-gray-100 pb-6 last:border-0">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className="font-bold text-primary">{review.userName}</h4>
                                <div className="flex text-terracotta text-sm mt-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={`w-4 h-4 ${star <= review.rating ? 'fill-current' : 'text-gray-300'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                            <span className="text-xs text-gray-400">
                                {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                        <p className="text-primary/80 leading-relaxed text-sm">{review.comment}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
