import { ProfileSidebar } from '@/components/profile/ProfileSidebar';
import { OrderCard } from '@/components/profile/OrderCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { currentUser } from '@clerk/nextjs/server';
import { getOrdersByEmail } from '@/lib/sanityQueries';
import Link from 'next/link';

export default async function OrdersPage() {
    const user = await currentUser();
    const email = user?.emailAddresses[0]?.emailAddress || '';

    const orders = email ? await getOrdersByEmail(email) : [];

    return (
        <div className="min-h-screen flex flex-col bg-[#F4F1EA]">
            <Header className="bg-white" />

            <div className="flex-1 pt-12 pb-24">
                <div className="container mx-auto px-4">
                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl text-[#2B2B2B] mb-2">My Orders</h1>
                        <p className="text-xs font-bold text-[#C28562] tracking-widest uppercase mb-6">
                            Track and Manage Your Purchases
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
                            <div className="space-y-6">
                                <div className="flex flex-col gap-6">
                                    <h2 className="font-serif text-2xl text-[#2B2B2B] mb-2">Order History</h2>

                                    {orders.length > 0 ? (
                                        orders.map((order) => (
                                            <OrderCard key={order._id} order={order} />
                                        ))
                                    ) : (
                                        <div className="bg-white border border-[#EAEAEA] p-12 text-center">
                                            <p className="text-gray-500 mb-6 font-serif text-lg">You haven't placed any orders yet.</p>
                                            <Link
                                                href="/collections"
                                                className="inline-block border border-[#2B2B2B] text-[#2B2B2B] px-8 py-3 text-xs font-bold tracking-widest hover:bg-[#2B2B2B] hover:text-white transition-colors uppercase"
                                            >
                                                Start Shopping
                                            </Link>
                                        </div>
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
