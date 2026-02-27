'use client';

import { useState } from 'react';
import { Search, Package, CheckCircle, Truck } from 'lucide-react';
import { getOrderStatus } from '@/lib/sanityQueries';
import { OrderStatus } from '@/types';

export default function TrackOrderPage() {
    const [orderId, setOrderId] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [orderData, setOrderData] = useState<OrderStatus | null>(null);

    const handleTrack = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderId || !email) return;

        setStatus('loading');
        setOrderData(null);

        try {
            const order = await getOrderStatus(orderId, email);
            if (order) {
                setOrderData(order);
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error("Tracking Error:", error);
            setStatus('error');
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] py-20 px-6">
            <div className="max-w-xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-serif text-[#2B2B2B] mb-4">Track Your Order</h1>
                    <p className="text-gray-600">
                        Enter your order ID and email used during checkout to see the current status of your shipment.
                    </p>
                </div>

                <div className="bg-white p-8 border border-[#E5E0D8] shadow-sm mb-8">
                    <form onSubmit={handleTrack} className="space-y-6">
                        <div>
                            <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-1">
                                Order ID (Payment ID)
                            </label>
                            <input
                                id="orderId"
                                type="text"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                placeholder="e.g. pi_3Q..."
                                className="w-full px-4 py-3 bg-white border border-[#E5E0D8] focus:border-[#C28562] focus:ring-1 focus:ring-[#C28562] outline-none transition-all rounded-sm"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 bg-white border border-[#E5E0D8] focus:border-[#C28562] focus:ring-1 focus:ring-[#C28562] outline-none transition-all rounded-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full bg-[#2B2B2B] text-white py-4 text-sm font-bold tracking-widest hover:bg-black transition-colors uppercase shadow-sm disabled:opacity-70 flex items-center justify-center"
                        >
                            {status === 'loading' ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            ) : (
                                <>
                                    <Search className="w-4 h-4 mr-2" />
                                    Track Order
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {status === 'error' && (
                    <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-sm text-center mb-8">
                        Order not found. Please check your details and try again.
                    </div>
                )}

                {status === 'success' && orderData && (
                    <div className="bg-white border border-[#E5E0D8] p-6 animate-fade-in">
                        <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-4 mb-6">
                            <div>
                                <p className="text-sm text-gray-500">Order ID</p>
                                <p className="font-bold text-[#2B2B2B] text-xs md:text-sm break-all">{orderData.orderNumber}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500">Order Date</p>
                                <p className="font-bold text-[#C28562]">{formatDate(orderData.orderDate)}</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {/* Simplified Status display */}
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-cream rounded-full">
                                    {orderData.status === 'delivered' ? <CheckCircle className="text-olive w-6 h-6" /> :
                                        orderData.status === 'shipped' ? <Truck className="text-[#C28562] w-6 h-6" /> :
                                            <Package className="text-[#C28562] w-6 h-6" />}
                                </div>
                                <div>
                                    <p className="font-serif text-xl text-[#2B2B2B] capitalize">{orderData.status}</p>
                                    <p className="text-gray-500">Current Status</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
