import Link from 'next/link';
import { Heart } from 'lucide-react';

export function EmptyWishlist() {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="font-serif text-xl text-[#2B2B2B] mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Explore our handcrafted collections and save your favorite pieces to create your perfect space.
            </p>
            <Link
                href="/collections"
                className="inline-block bg-[#2B2B2B] text-white px-8 py-3 text-sm font-bold tracking-widest hover:bg-black transition-colors"
            >
                START SHOPPING
            </Link>
        </div>
    );
}
