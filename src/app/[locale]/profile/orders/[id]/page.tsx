import { ProfileSidebar } from '@/components/profile/ProfileSidebar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { currentUser } from '@clerk/nextjs/server';
import { getOrderByNumber } from '@/lib/sanityQueries';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function OrderDetailsPage({ params }: { params: { id: string } }) {
    const user = await currentUser();
    const email = user?.emailAddresses[0]?.emailAddress || '';
    const order = await getOrderByNumber(params.id, email);

    if (!order) {
        return (
            <div className="min-h-screen flex flex-col bg-[#F4F1EA]">
                <Header className="bg-white" />
                <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <h1 className="font-serif text-2xl text-[#2B2B2B] mb-4">Order Not Found</h1>
                    <Link href="/profile/orders" className="text-[#C28562] font-bold tracking-widest uppercase text-xs">
                        Back to My Orders
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    const formattedDate = new Date(order.orderDate).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="min-h-screen flex flex-col bg-[#F4F1EA]">
            <Header className="bg-white" />

            <div className="flex-1 pt-12 pb-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <Link href="/profile/orders" className="flex items-center gap-2 text-gray-500 hover:text-[#C28562] transition-colors mb-8 text-xs font-bold tracking-widest uppercase">
                            <ChevronLeft size={16} />
                            BACK TO ORDERS
                        </Link>

                        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                            {/* Sidebar */}
                            <aside className="hidden md:block">
                                <ProfileSidebar />
                            </aside>

                            {/* Main Content */}
                            <main className="flex-1">
                                <div className="bg-white border border-[#EAEAEA] overflow-hidden">
                                    {/* Order Header */}
                                    <div className="p-6 md:p-8 border-b border-[#EAEAEA] bg-[#F9F9F9] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                        <div>
                                            <h1 className="font-serif text-2xl md:text-3xl text-[#2B2B2B] mb-1">Order #{order.orderNumber}</h1>
                                            <p className="text-sm text-gray-500">Placed on {formattedDate}</p>
                                        </div>
                                        <div className={cn(
                                            "px-4 py-2 text-[10px] font-bold text-white uppercase tracking-widest",
                                            order.status === 'delivered' ? "bg-[#B0B7A6]" : "bg-[#C28562]"
                                        )}>
                                            {order.status}
                                        </div>
                                    </div>

                                    {/* Order Status Stepper (Simplified) */}
                                    <div className="p-6 md:p-8 border-b border-[#EAEAEA]">
                                        <div className="flex justify-between items-center max-w-2xl mx-auto">
                                            <StatusStep icon={<Clock size={20} />} label="Pending" active={true} completed={['processing', 'shipped', 'delivered'].includes(order.status)} />
                                            <div className="h-0.5 flex-1 bg-gray-100 mx-2"></div>
                                            <StatusStep icon={<Package size={20} />} label="Processing" active={['processing', 'shipped', 'delivered'].includes(order.status)} completed={['shipped', 'delivered'].includes(order.status)} />
                                            <div className="h-0.5 flex-1 bg-gray-100 mx-2"></div>
                                            <StatusStep icon={<Truck size={20} />} label="Shipped" active={['shipped', 'delivered'].includes(order.status)} completed={order.status === 'delivered'} />
                                            <div className="h-0.5 flex-1 bg-gray-100 mx-2"></div>
                                            <StatusStep icon={<CheckCircle size={20} />} label="Delivered" active={order.status === 'delivered'} completed={order.status === 'delivered'} />
                                        </div>
                                    </div>

                                    {/* Items List */}
                                    <div className="p-6 md:p-8">
                                        <h2 className="font-serif text-xl text-[#2B2B2B] mb-6">Order Items</h2>
                                        <div className="space-y-6">
                                            {order.items.map((item, idx) => (
                                                <div key={idx} className="flex gap-6 pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                                                    <div className="relative w-24 h-32 flex-shrink-0">
                                                        <Image src={item.product.image} alt={item.product.title} fill className="object-cover" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h3 className="font-serif text-lg text-[#2B2B2B] mb-1">{item.product.title}</h3>
                                                        <p className="text-xs text-gray-400 mb-4">{item.product.category}</p>
                                                        <div className="flex justify-between items-end">
                                                            <div className="text-xs text-gray-500 space-y-1">
                                                                <p>Size: {item.size || 'N/A'}</p>
                                                                <p>Quantity: {item.quantity}</p>
                                                            </div>
                                                            <p className="font-medium text-[#C28562]">${item.product.price.toLocaleString()}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Totals & Shipping Info */}
                                    <div className="p-6 md:p-8 bg-[#F9F9F9] grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <h2 className="font-serif text-lg text-[#2B2B2B] mb-4">Customer Details</h2>
                                            <div className="text-sm text-gray-500 space-y-1">
                                                <p className="text-[#2B2B2B] font-medium">{order.customerName}</p>
                                                <p>{order.email}</p>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500">Subtotal</span>
                                                <span className="text-[#2B2B2B] font-medium">${order.totalPrice.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500">Shipping</span>
                                                <span className="text-olive font-medium">Free</span>
                                            </div>
                                            <div className="border-t border-[#EAEAEA] pt-3 flex justify-between items-baseline">
                                                <span className="font-serif text-lg text-[#2B2B2B]">Total</span>
                                                <span className="font-serif text-2xl text-[#C28562]">${order.totalPrice.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </main>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

function StatusStep({ icon, label, active, completed }: { icon: React.ReactNode, label: string, active: boolean, completed: boolean }) {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className={cn(
                "p-3 rounded-full border transition-colors",
                completed ? "bg-[#B0B7A6] border-[#B0B7A6] text-white" :
                    active ? "bg-[#C28562] border-[#C28562] text-white" :
                        "bg-white border-gray-100 text-gray-300"
            )}>
                {icon}
            </div>
            <span className={cn(
                "text-[10px] font-bold uppercase tracking-widest",
                active || completed ? "text-[#2B2B2B]" : "text-gray-300"
            )}>
                {label}
            </span>
        </div>
    );
}
