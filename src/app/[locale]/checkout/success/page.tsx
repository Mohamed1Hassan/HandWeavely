'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useSearchParams } from 'next/navigation';

export default function CheckoutSuccessPage() {
    const { clearCart } = useCart();
    const searchParams = useSearchParams();
    const paymentIntent = searchParams.get('payment_intent');

    useEffect(() => {
        if (paymentIntent) {
            clearCart();
        }
    }, [paymentIntent, clearCart]);

    return (
        <div className="min-h-screen bg-[#F9F4EC] flex items-center justify-center p-4">
            <div className="bg-white max-w-md w-full p-8 rounded-lg shadow-sm border border-[#E5E0D8] text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                </div>

                <h1 className="font-serif text-3xl text-primary mb-2">Thank you!</h1>
                <p className="text-gray-500 mb-8">
                    Your order has been placed successfully. You will receive a confirmation email shortly.
                </p>

                <div className="bg-gray-50 p-4 rounded-md mb-8 text-left text-sm">
                    <p className="text-gray-500 mb-1">Payment Reference:</p>
                    <p className="font-mono text-primary font-medium truncate">{paymentIntent}</p>
                </div>

                <Link
                    href="/collections"
                    className="block w-full bg-primary text-white py-3 rounded-sm font-medium hover:bg-primary/90 transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
}
