"use client";

import { Info, Lock } from "lucide-react";

interface CartSummaryProps {
    subtotal: number;
    savings: number;
    shipping: number;
    tax: number;
    total: number;
}

export default function CartSummary({
    subtotal,
    savings,
    shipping,
    tax,
    total,
}: CartSummaryProps) {
    const formatPrice = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
        }).format(amount);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col gap-6 h-fit sticky top-24">
            <h2 className="text-xl font-serif text-primary">Order Summary</h2>

            <div className="space-y-3 pb-6 border-b border-gray-100">
                <div className="flex justify-between text-gray-600">
                    <span>Subtotal (3 items)</span>
                    <span className="font-medium text-primary">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                    <span>Savings</span>
                    <span>-{formatPrice(savings)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-accent">FREE</span>
                </div>
                <div className="flex justify-between text-gray-600 items-center">
                    <div className="flex items-center gap-1">
                        <span>Tax (estimated)</span>
                        <Info size={14} className="text-gray-400" />
                    </div>
                    <span className="font-medium text-primary">{formatPrice(tax)}</span>
                </div>
            </div>

            <div className="space-y-4">
                <div>
                    <label htmlFor="promo" className="text-sm font-medium text-primary mb-1 block">
                        Promo Code
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            id="promo"
                            placeholder="Enter code"
                            className="flex-1 px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-accent text-sm"
                        />
                        <button className="px-4 py-2 bg-primary text-white rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                            Apply
                        </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                        Try <span className="font-medium text-terracotta">HERITAGE15</span> for 15% off your first order
                    </p>
                </div>

                <div>
                    <label className="text-sm font-medium text-primary mb-1 block">
                        Shipping Estimate
                    </label>
                    <div className="space-y-2">
                        <select className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-accent text-sm bg-white">
                            <option>United States</option>
                            <option>Canada</option>
                            <option>United Kingdom</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Postal Code"
                            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-accent text-sm"
                        />
                        <button className="w-full py-2 border border-terracotta text-terracotta rounded-md text-sm font-medium hover:bg-terracotta hover:text-white transition-colors">
                            Calculate Shipping
                        </button>
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between items-end mb-6">
                    <span className="text-lg font-serif text-primary">Total</span>
                    <div className="text-right">
                        <span className="text-2xl font-serif text-terracotta font-medium block">
                            {formatPrice(total)}
                        </span>
                        <span className="text-xs text-gray-400">
                            Import duties included for international orders
                        </span>
                    </div>
                </div>

                <button className="w-full py-3 bg-accent text-white rounded-md font-medium hover:bg-accent/90 transition-colors shadow-sm mb-3">
                    Proceed to Checkout
                </button>
                <button className="w-full py-3 bg-white border border-gray-200 text-primary rounded-md font-medium hover:bg-gray-50 transition-colors">
                    Save Shopping Bag
                </button>

                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
                    <Lock size={12} />
                    <span>Secure Checkout</span>
                </div>
            </div>
        </div>
    );
}
