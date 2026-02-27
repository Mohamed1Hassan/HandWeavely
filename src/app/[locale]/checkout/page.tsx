"use client";

import { useState } from "react";
import CheckoutLayout from "@/components/checkout/CheckoutLayout";
import OrderSummary from "@/components/checkout/OrderSummary";
import ShippingForm from "@/components/checkout/ShippingForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

import { ShippingFormData } from "@/lib/schemas/checkout";
import { useToast } from "@/context/ToastContext";
import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

import { Elements } from '@stripe/react-stripe-js';
import { stripePromise } from '@/lib/stripe';
import StripePaymentForm from "@/components/checkout/StripePaymentForm";
import ErrorBoundary from "@/components/ErrorBoundary";

// ... existing imports

export default function CheckoutPage() {
    const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
    const [clientSecret, setClientSecret] = useState<string>('');
    const [shippingData, setShippingData] = useState<ShippingFormData | undefined>(undefined);
    const { items, subtotal } = useCart();
    const { showToast } = useToast();
    const router = useRouter();

    useEffect(() => {
        if (items.length === 0 && step !== 'review') {
            router.replace(`/cart`);
        }
    }, [items, step, router]);

    // Calculate totals
    const shipping = subtotal > 2000 ? 0 : 50;
    const tax = subtotal * 0.10;
    const total = subtotal + shipping + tax;

    // Stripe options
    const options = {
        clientSecret,
        appearance: {
            theme: 'stripe' as const,
        }
    };

    const handleShippingSubmit = (data: ShippingFormData) => {
        console.log("Shipping Data:", data);
        setShippingData(data);

        // Fetch Client Secret
        fetch("/api/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items, shippingAddress: data }),
        })
            .then((res) => res.json())
            .then((data) => {
                setClientSecret(data.clientSecret);
                setStep('payment');
                window.scrollTo(0, 0);
                showToast("Address saved. Secure connection established.", "success");
            })
            .catch((error) => {
                console.error("Payment intent creation failed:", error);
                showToast("Failed to connect to payment provider. Please try again.", "error");
            });
    };

    const handleBackToShipping = () => {
        setStep('shipping');
    };

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="flex-1 container mx-auto px-4 py-8 md:py-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* Left Column: Forms */}
                    <div className="lg:col-span-7">
                        <CheckoutLayout currentStep={step}>
                            {step === 'shipping' && (
                                <ShippingForm
                                    onSubmit={handleShippingSubmit}
                                    initialData={shippingData}
                                />
                            )}
                            {step === 'payment' && clientSecret && (
                                <ErrorBoundary name="Stripe Payment">
                                    <Elements stripe={stripePromise} options={options}>
                                        <StripePaymentForm total={total} onBack={handleBackToShipping} />
                                    </Elements>
                                </ErrorBoundary>
                            )}
                        </CheckoutLayout>
                    </div>

                    {/* Right Column: Summary */}
                    <div className="lg:col-span-5">
                        <OrderSummary
                            subtotal={subtotal}
                            shipping={shipping}
                            tax={tax}
                            total={total}
                        />
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
