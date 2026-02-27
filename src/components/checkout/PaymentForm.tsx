"use client";

import { CreditCard, Lock } from "lucide-react";

interface PaymentFormProps {
    onSubmit: (e: React.FormEvent) => void;
    onBack: () => void;
}

export default function PaymentForm({ onSubmit, onBack }: PaymentFormProps) {
    return (
        <form onSubmit={onSubmit} className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
            <div className="mb-6 pb-6 border-b border-gray-100">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <p className="text-gray-500 text-sm">Contact</p>
                        <p className="font-medium text-primary">test@example.com</p>
                    </div>
                    <button type="button" onClick={onBack} className="text-sm text-accent hover:text-accent/80 font-medium">Change</button>
                </div>
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-gray-500 text-sm">Ship to</p>
                        <p className="font-medium text-primary">123 Street Name, City, Country</p>
                    </div>
                    <button type="button" onClick={onBack} className="text-sm text-accent hover:text-accent/80 font-medium">Change</button>
                </div>
            </div>

            <h2 className="text-xl font-serif text-primary mb-6">Payment Method</h2>

            <div className="space-y-4 mb-8">
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                    {/* Credit Card Option */}
                    <div className="p-4 flex items-center gap-3 border-b border-gray-200 bg-gray-50">
                        <input type="radio" id="credit-card" name="paymentAttempt" defaultChecked className="text-accent focus:ring-accent" />
                        <label htmlFor="credit-card" className="flex-1 font-medium text-primary cursor-pointer">Credit Card</label>
                        <CreditCard size={20} className="text-gray-400" />
                    </div>

                    {/* Credit Card Details */}
                    <div className="p-6 bg-white space-y-4">
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Card Number</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none"
                                    placeholder="0000 0000 0000 0000"
                                />
                                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Expiration (MM/YY)</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none"
                                    placeholder="MM / YY"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Security Code</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none"
                                    placeholder="CVC"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">Name on Card</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none"
                                placeholder="Name on Card"
                            />
                        </div>
                    </div>
                </div>

                {/* PayPal Option (Visual only for now) */}
                <div className="border border-gray-200 rounded-lg p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer">
                    <input type="radio" id="paypal" name="paymentAttempt" className="text-accent focus:ring-accent" />
                    <label htmlFor="paypal" className="flex-1 font-medium text-primary cursor-pointer">PayPal</label>
                    {/* <span className="font-bold text-blue-700 italic">PayPal</span> */}
                </div>
            </div>

            <div className="mt-8 flex justify-between items-center">
                <button type="button" onClick={onBack} className="text-primary hover:text-primary/80 font-medium transition-colors">
                    Return to shipping
                </button>
                <button
                    type="submit"
                    className="px-8 py-3 bg-accent text-white font-medium rounded-md hover:bg-accent/90 transition-colors shadow-sm"
                >
                    Pay Now
                </button>
            </div>
        </form>
    );
}
