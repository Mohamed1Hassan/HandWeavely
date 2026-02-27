'use client';

import { useState } from 'react';
import { updateOrderStatus } from '@/app/actions/admin';
import { Eye, ChevronDown, Check, X, Loader2, Search, Filter } from 'lucide-react';
import { format } from 'date-fns';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface OrderItem {
    quantity: number;
    price: number;
    product: {
        title: string;
        mainImage: any;
    };
}

interface Order {
    _id: string;
    orderNumber: string;
    customerName: string;
    email: string;
    totalPrice: number;
    status: string;
    _createdAt: string;
    items: OrderItem[];
}

interface AdminDashboardProps {
    orders: Order[];
}

const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    paid: 'bg-emerald-100 text-emerald-800',
};

export default function AdminDashboard({ orders }: AdminDashboardProps) {
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState<string | null>(null); // Order ID being updated
    const [searchTerm, setSearchTerm] = useState("");
    const [filter, setFilter] = useState("all");
    const router = useRouter();

    const handleStatusChange = async (orderId: string, newStatus: string) => {
        setIsLoading(orderId);
        try {
            await updateOrderStatus(orderId, newStatus);
            // Optimistic update or wait for router refresh
            router.refresh();
        } catch (error) {
            alert('Failed to update status');
        } finally {
            setIsLoading(null);
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesStatus = filter === "all" || order.status === filter;
        const matchesSearch =
            (order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) || '') ||
            (order.orderNumber?.includes(searchTerm) || '');
        return matchesStatus && matchesSearch;
    });

    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
    const totalOrders = orders.length;

    return (
        <div className="space-y-6">
            {/* Analytics Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Total Revenue</h3>
                    <p className="text-3xl font-serif font-bold text-primary">
                        ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Total Orders</h3>
                    <p className="text-3xl font-serif font-bold text-primary">
                        {totalOrders}
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                {/* Header / Filter Toolbar */}
                <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search orders (ID or Name)..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 text-sm overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                        {['all', 'pending', 'paid', 'shipped', 'delivered', 'cancelled'].map((s) => (
                            <button
                                key={s}
                                onClick={() => setFilter(s)}
                                className={`px-3 py-1.5 rounded-full capitalize transition-colors whitespace-nowrap ${filter === s ? 'bg-primary text-white shadow-sm' : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100'}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-[#F9F4EC] text-primary uppercase font-bold text-xs">
                            <tr>
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredOrders.length > 0 ? (
                                filteredOrders.map((order) => (
                                    <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-gray-600 text-xs">#{order.orderNumber?.slice(-8)}</td>
                                        <td className="px-6 py-4 text-gray-500">
                                            {order._createdAt ? format(new Date(order._createdAt), 'MMM dd, yyyy') : 'N/A'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-primary">{order.customerName}</div>
                                            <div className="text-xs text-gray-400">{order.email}</div>
                                        </td>
                                        <td className="px-6 py-4 font-serif font-bold text-primary">
                                            ${order.totalPrice?.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="relative group inline-block">
                                                <button disabled={!!isLoading} className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1 ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                                                    {isLoading === order._id ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                                                    {order.status}
                                                    <ChevronDown className="w-3 h-3 ml-1 opacity-50" />
                                                </button>

                                                {/* Dropdown */}
                                                <div className="absolute top-full left-0 mt-1 w-36 bg-white rounded-md shadow-xl border border-gray-100 hidden group-hover:block z-50 p-1">
                                                    {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                                                        <button
                                                            key={status}
                                                            onClick={() => handleStatusChange(order._id, status)}
                                                            className="block w-full text-left px-3 py-2 text-xs hover:bg-gray-50 rounded-sm capitalize text-gray-700 font-medium transition-colors"
                                                        >
                                                            {status}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="text-primary/60 hover:text-terracotta transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-wider border border-primary/10 px-3 py-1.5 rounded-sm hover:border-terracotta/30"
                                            >
                                                <Eye className="w-3.5 h-3.5" /> View
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                                        No orders found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Order Details Modal */}
                {selectedOrder && (
                    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[#F9F4EC]/50">
                                <div>
                                    <h3 className="text-xl font-serif font-bold text-primary">Order #{selectedOrder.orderNumber}</h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Placed on {selectedOrder._createdAt ? format(new Date(selectedOrder._createdAt), 'PPpp') : 'N/A'}
                                    </p>
                                </div>
                                <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                    <X className="w-5 h-5 text-gray-400" />
                                </button>
                            </div>

                            <div className="p-6 space-y-8">
                                {/* Customer Info */}
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Customer</h4>
                                        <div className="font-medium text-primary">{selectedOrder.customerName}</div>
                                        <div className="text-gray-500 text-sm">{selectedOrder.email}</div>
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Payment Status</h4>
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${statusColors[selectedOrder.status]}`}>
                                            {selectedOrder.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Items */}
                                <div>
                                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Items</h4>
                                    <div className="space-y-4">
                                        {selectedOrder.items?.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                                <div className="w-12 h-12 bg-gray-200 rounded-md overflow-hidden relative flex-shrink-0">
                                                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 font-bold">IMG</div>
                                                </div>
                                                <div className="flex-1">
                                                    <h5 className="font-medium text-primary text-sm">{item.product?.title || 'Unknown Product'}</h5>
                                                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                                <div className="font-serif font-bold text-primary">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Footer Total */}
                                <div className="flex justify-end pt-4 border-t border-gray-100">
                                    <div className="text-right">
                                        <span className="text-gray-500 text-sm mr-4">Total Amount</span>
                                        <span className="text-2xl font-serif font-bold text-primary">${selectedOrder.totalPrice?.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
