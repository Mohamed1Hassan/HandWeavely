'use client';

import { ProfileSidebar } from '@/components/profile/ProfileSidebar';
import { WishlistCard } from '@/components/profile/WishlistCard';
import { EmptyWishlist } from '@/components/profile/EmptyWishlist';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const WISHLIST_ITEMS = [
    {
        id: 1,
        image: "/assets/wishlist/item-1.jpg",
        title: "Bohemian Fringe Rug",
        size: "4' x 6'",
        price: "$685.00",
        stockStatus: "IN_STOCK" as const
    },
    {
        id: 2,
        image: "/assets/wishlist/item-2.jpg",
        title: "Berber Diamond Weave",
        size: "6' x 9'",
        price: "$1,120.00",
        stockStatus: "LOW_STOCK" as const
    },
    {
        id: 3,
        image: "/assets/wishlist/item-3.jpg",
        title: "Striped Flatweave",
        size: "5' x 8'",
        price: "$795.00",
        stockStatus: "IN_STOCK" as const
    },
    {
        id: 4,
        image: "/assets/wishlist/item-4.jpg",
        title: "Anatolian Runner",
        size: "2.5' x 10'",
        price: "$945.00",
        stockStatus: "OUT_OF_STOCK" as const
    },
    {
        id: 5,
        image: "/assets/wishlist/item-5.jpg",
        title: "Natural Jute Weave",
        size: "8' x 10'",
        price: "$565.00",
        stockStatus: "IN_STOCK" as const
    },
    {
        id: 6,
        image: "/assets/wishlist/item-6.jpg",
        title: "Turkish Medallion",
        size: "7' x 9'",
        price: "$1,875.00",
        stockStatus: "LOW_STOCK" as const
    }
];

export default function WishlistPage() {
    // Determine which view to render (items or empty)
    // To test empty state, uncomment data below:
    const items = WISHLIST_ITEMS;
    // const items = []; 

    return (
        <div className="min-h-screen flex flex-col bg-[#F4F1EA]">
            <Header className="bg-white" />

            <div className="flex-1 pt-12 pb-24">
                <div className="container mx-auto px-4">
                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl text-[#2B2B2B] mb-2">Your Wishlist</h1>
                        <p className="text-xs font-bold text-[#C28562] tracking-widest uppercase mb-6">
                            Saved Items for Later
                        </p>
                        <div className="w-12 h-0.5 bg-[#C28562] mx-auto opacity-50"></div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 md:gap-16 max-w-6xl mx-auto">
                        {/* Sidebar */}
                        <aside>
                            <ProfileSidebar />
                        </aside>

                        {/* Main Content */}
                        <main className="flex-1">
                            <div className="space-y-8">
                                <div>
                                    <h2 className="font-serif text-2xl text-[#2B2B2B] mb-6">My Wishlist</h2>
                                    <div className="w-full h-px bg-gray-200 mb-8"></div>

                                    {items.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                                            {items.map((item) => (
                                                <WishlistCard
                                                    key={item.id}
                                                    image={item.image}
                                                    title={item.title}
                                                    size={item.size}
                                                    price={item.price}
                                                    stockStatus={item.stockStatus}
                                                />
                                            ))}
                                        </div>
                                    ) : (
                                        <EmptyWishlist />
                                    )}
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
