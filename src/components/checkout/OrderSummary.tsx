"use client";

import { Info } from "lucide-react";

interface OrderSummaryProps {
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
}

export default function OrderSummary({
    subtotal,
    shipping,
    tax,
    total,
}: OrderSummaryProps) {
    const formatPrice = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
        }).format(amount);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col gap-6 sticky top-24">
            <h2 className="text-xl font-serif text-primary">Order Summary</h2>

            {/* List of items can be added here if needed, for now just totals */}

            <div className="space-y-3 pb-6 border-b border-gray-100">
                <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-primary">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-accent">
                        {shipping === 0 ? "FREE" : formatPrice(shipping)}
                    </span>
                </div>
                <div className="flex justify-between text-gray-600 items-center">
                    <div className="flex items-center gap-1">
                        <span>Tax</span>
                        <Info size={14} className="text-gray-400 cursor-help" aria-label="Estimated based on your location" />
                    </div>
                    <span className="font-medium text-primary">{formatPrice(tax)}</span>
                </div>
            </div>

            <div className="flex justify-between items-end">
                <span className="text-lg font-serif text-primary">Total</span>
                <div className="text-right">
                    <span className="text-2xl font-serif text-terracotta font-medium block">
                        {formatPrice(total)}
                    </span>
                    <span className="text-xs text-gray-400">USD</span>
                </div>
            </div>

            <div className="text-xs text-gray-400 mt-2 bg-gray-50 p-3 rounded">
                By placing this order, you agree to our Terms of Service and Privacy Policy.
            </div>
        </div>
    );
}
