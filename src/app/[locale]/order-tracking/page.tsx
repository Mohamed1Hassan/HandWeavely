"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getOrderByNumber } from "@/lib/sanityQueries";
import { Order } from "@/types";
import { Search, Loader2, Package, Calendar, CreditCard, User } from "lucide-react";
import Link from 'next/link';

export default function OrderTrackingPage() {
    const [orderNumber, setOrderNumber] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [order, setOrder] = useState<Order | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleTrackOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setOrder(null);

        try {
            const data = await getOrderByNumber(orderNumber.trim(), email.trim());
            if (data) {
                setOrder(data);
            } else {
                setError("Order not found. Please check your order number and email.");
            }
        } catch (err) {
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-cream flex flex-col">
            <Header />

            <div className="flex-grow container mx-auto px-4 py-16 text-primary">
                <div className="max-w-2xl mx-auto">
                    <h1 className="font-serif text-4xl md:text-5xl text-center mb-4">Track Your Order</h1>
                    <p className="text-primary/60 text-center mb-12">Enter your order details to check the current status and delivery progress.</p>

                    <form onSubmit={handleTrackOrder} className="bg-white p-8 rounded-lg shadow-sm border border-black/5 space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium opacity-70">Order Number</label>
                            <input
                                type="text"
                                value={orderNumber}
                                onChange={(e) => setOrderNumber(e.target.value)}
                                placeholder="pi_xxxxxxxxxxxxx"
                                required
                                className="w-full px-4 py-3 rounded-md border border-gray-200 focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium opacity-70">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                required
                                className="w-full px-4 py-3 rounded-md border border-gray-200 focus:border-terracotta focus:ring-1 focus:ring-terracotta outline-none transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-accent text-white py-4 rounded-md font-medium hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                            {loading ? "Tracking..." : "Track Order"}
                        </button>
                    </form>

                    {error && (
                        <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-md text-center border border-red-100">
                            {error}
                        </div>
                    )}

                    {order && (
                        <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="bg-white p-8 rounded-lg shadow-sm border border-black/5 divide-y divide-gray-100">
                                <div className="pb-6 grid grid-cols-2 gap-4">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs uppercase tracking-wider opacity-50 flex items-center gap-1">
                                            <Package className="w-3 h-3" /> Status
                                        </span>
                                        <span className="font-medium text-accent uppercase">{order.status}</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs uppercase tracking-wider opacity-50 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> Date
                                        </span>
                                        <span className="font-medium">{new Date(order.orderDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs uppercase tracking-wider opacity-50 flex items-center gap-1">
                                            <CreditCard className="w-3 h-3" /> Total Items
                                        </span>
                                        <span className="font-medium">{order.items.length} piece(s)</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-xs uppercase tracking-wider opacity-50 flex items-center gap-1">
                                            <User className="w-3 h-3" /> Customer
                                        </span>
                                        <span className="font-medium">{order.customerName}</span>
                                    </div>
                                </div>

                                <div className="pt-6 space-y-4">
                                    <h3 className="font-serif text-xl border-b border-gray-100 pb-2">Order Items</h3>
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 items-center">
                                            <div className="bg-gray-50 p-2 rounded w-16 h-16 flex items-center justify-center shrink-0">
                                                <Package className="w-8 h-8 opacity-20" />
                                            </div>
                                            <div className="flex-grow">
                                                <p className="font-medium">{item.product.title}</p>
                                                <p className="text-sm opacity-60">{item.size && `Size: ${item.size} • `}Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </main>
    );
}
