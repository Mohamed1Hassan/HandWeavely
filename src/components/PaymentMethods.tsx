"use client";

import { CreditCard } from "lucide-react";

export default function PaymentMethods() {
    const methods = ["VISA", "Mastercard", "Amex", "Discover", "PayPal", "Apple Pay", "Google Pay"];

    return (
        <div className="py-12 bg-white mt-8 border-t border-gray-100">
            <div className="container mx-auto px-4 text-center">
                <h3 className="text-xl font-serif text-primary mb-2">Secure Payment Options</h3>
                <p className="text-sm text-gray-500 mb-8">
                    We accept all major payment methods for your convenience
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    {methods.map((method) => (
                        <div
                            key={method}
                            className="flex items-center justify-center w-16 h-10 border border-gray-200 rounded-md bg-white text-xs font-medium text-gray-600 shadow-sm hover:border-terracotta/50 transition-colors cursor-default"
                            title={method}
                        >
                            {getImageForMethod(method)}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Helper to simulate logos if we had them, strictly text/icon for now to be safe
function getImageForMethod(name: string) {
    // In a real scenario, these would be <Image /> components
    // For now, we use text or icons to represent them elegantly
    if (name === "VISA") return <span className="font-bold text-blue-700">VISA</span>;
    if (name === "Mastercard") return <div className="flex -space-x-1"><div className="w-3 h-3 rounded-full bg-red-500"></div><div className="w-3 h-3 rounded-full bg-yellow-500"></div></div>;
    if (name === "PayPal") return <span className="font-bold text-blue-500 italic">Pay<span className="text-blue-700">Pal</span></span>;
    return <span className="scale-75 text-[10px]">{name}</span>;
}
