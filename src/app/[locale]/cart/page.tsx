"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartItem from "@/components/CartItem";
import CartSummary from "@/components/CartSummary";
import CartBenefits from "@/components/CartBenefits";
import PaymentMethods from "@/components/PaymentMethods";
import CartRecommendations from "@/components/CartRecommendations";
import CartCareGuide from "@/components/CartCareGuide";
import CartTestimonials from "@/components/CartTestimonials";
import CartNewsletter from "@/components/CartNewsletter";
import { CheckCircle2, Truck, AlertCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useToast } from "@/context/ToastContext";

export default function CartPage() {
    const { items, updateQuantity, removeFromCart, subtotal, clearCart, setItems } = useCart();
    const { showToast } = useToast();
    const [isValidating, setIsValidating] = useState(false);
    const [priceUpdates, setPriceUpdates] = useState<{ id: string; oldPrice: number; newPrice: number }[]>([]);

    useEffect(() => {
        const validatePrices = async () => {
            if (items.length === 0) return;
            setIsValidating(true);
            try {
                const response = await fetch('/api/validate-cart-prices', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ items: items.map(i => ({ id: i.id, price: i.price })) }),
                });
                const data = await response.json();
                if (data.updates && data.updates.length > 0) {
                    setPriceUpdates(data.updates);
                    showToast('Some prices in your cart have changed.', 'info');

                    // Optionally update the items in context automatically
                    const updatedItems = items.map(item => {
                        const update = data.updates.find((u: any) => u.id === item.id);
                        return update ? { ...item, price: update.newPrice } : item;
                    });
                    setItems(updatedItems);
                }
            } catch (error) {
                console.error("Price validation failed", error);
            } finally {
                setIsValidating(false);
            }
        };

        const timeoutId = setTimeout(validatePrices, 1000);
        return () => clearTimeout(timeoutId);
    }, [items.length]); // Only validate on mount or when items count changes to avoid loops

    // Calculations
    const shipping = subtotal > 2000 ? 0 : 50;
    const tax = subtotal * 0.10;
    const total = subtotal + shipping + tax;

    // Calculate savings if applicable (assuming originalPrice is available in product data if you add it to CartItem type later)
    // For now, we'll simpler logic or 0
    const savings = 0;

    return (
        <main className="min-h-screen flex flex-col bg-[#F9F7F2]">
            <Header />

            <div className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-serif text-primary mb-3">Your Shopping Bag</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Handpicked treasures awaiting their forever home. Each piece carries centuries of tradition and artisan craftsmanship.
                    </p>
                </div>

                {items.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-lg border border-gray-100 shadow-sm">
                        <p className="text-xl text-primary mb-6">Your cart is currently empty.</p>
                        <Link href="/collections" className="inline-block bg-primary text-cream px-8 py-3 rounded-none uppercase tracking-wider hover:bg-terracotta transition-colors">
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        {/* Left Column: Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {/* Shipping Banner */}
                            <div className="bg-white p-4 rounded-lg border border-gray-100 flex items-center gap-4 text-primary shadow-sm">
                                <div className="p-2 bg-cream rounded-full text-terracotta">
                                    <Truck size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-sm">Free Shipping Eligible</p>
                                    <p className="text-xs text-gray-500">Orders over $2,000 qualify for complimentary delivery</p>
                                </div>
                                {subtotal >= 2000 ? (
                                    <CheckCircle2 size={20} className="text-olive" />
                                ) : (
                                    <span className="text-xs text-gray-400">Add ${(2000 - subtotal).toLocaleString()} more</span>
                                )}
                            </div>

                            {/* Cart Items List */}
                            <div className="space-y-4">
                                {items.map((item) => (
                                    <CartItem
                                        key={`${item.id}-${item.size}`}
                                        {...item}
                                        imageSrc={item.image} // Map context 'image' to component 'imageSrc' if needed, or update component
                                        tags={item.size ? [item.size] : []} // Fallback tags
                                        collection=""
                                        stockStatus="In Stock"
                                        origin=""
                                        onUpdateQuantity={(q) => updateQuantity(item.id, q, item.size)}
                                        onRemove={() => removeFromCart(item.id, item.size)}
                                        onSaveForLater={() => { }}
                                    />
                                ))}
                            </div>

                            <div className="flex justify-between items-center pt-4">
                                <Link href="/collections" className="text-gray-500 hover:text-primary text-sm flex items-center gap-2 transition-colors">
                                    ← Continue Shopping
                                </Link>
                                <button
                                    onClick={clearCart}
                                    className="text-gray-500 hover:text-red-500 text-sm transition-colors"
                                >
                                    Clear Shopping Bag
                                </button>
                            </div>
                        </div>

                        {/* Right Column: Summary */}
                        <div className="lg:col-span-1">
                            <CartSummary
                                subtotal={subtotal}
                                savings={savings}
                                shipping={shipping}
                                tax={tax}
                                total={total}
                            />
                        </div>
                    </div>
                )}

                <div className="mt-16">
                    <CartBenefits />
                    <PaymentMethods />
                    <CartRecommendations />
                    <CartCareGuide />
                    <CartTestimonials />
                    <CartNewsletter />
                </div>
            </div>

            <Footer />
        </main>
    );
}
