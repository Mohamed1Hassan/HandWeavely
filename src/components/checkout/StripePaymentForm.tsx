'use client';

import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useState } from 'react';
import { useToast } from "@/context/ToastContext";
import { useCart } from "@/context/CartContext";

interface StripePaymentFormProps {
    total: number;
    onBack: () => void;
}

export default function StripePaymentForm({ total, onBack }: StripePaymentFormProps) {
    const stripe = useStripe();
    const elements = useElements();
    const [theme, setTheme] = useState<'stripe' | 'night' | 'flat'>('flat');
    const [isLoading, setIsLoading] = useState(false);
    const { showToast } = useToast();
    const { clearCart } = useCart();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setIsLoading(true);

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                // Make sure to change this to your payment completion page
                return_url: `${window.location.origin}/checkout/success`,
            },
        });

        // This point will only be reached if there is an immediate error when
        // confirming the payment. Otherwise, your customer will be redirected to
        // your `return_url`. For some payment methods like iDEAL, your customer will
        // be redirected to an intermediate site first to authorize the payment, then
        // redirected to the `return_url`.
        if (error.type === "card_error" || error.type === "validation_error") {
            showToast(error.message || "An unexpected error occurred.", "error");
        } else {
            showToast("An unexpected error occurred.", "error");
        }

        setIsLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="mb-6 pb-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-xl font-serif text-primary">Secure Payment</h2>
                <span className="text-sm text-gray-400">Encrypted by Stripe</span>
            </div>

            <div className="mb-6">
                <PaymentElement
                    options={{
                        layout: "tabs",
                    }}
                />
            </div>

            <div className="mt-8 flex justify-between items-center">
                <button
                    type="button"
                    onClick={onBack}
                    className="text-primary hover:text-primary/80 font-medium transition-colors"
                >
                    Return to shipping
                </button>
                <button
                    disabled={isLoading || !stripe || !elements}
                    type="submit"
                    className="px-8 py-3 bg-accent text-white font-medium rounded-md hover:bg-accent/90 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {isLoading ? "Processing..." : `Pay $${total.toLocaleString()}`}
                </button>
            </div>
        </form>
    );
}
