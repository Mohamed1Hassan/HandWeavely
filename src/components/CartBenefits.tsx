"use client";

import { ShieldCheck, Truck, RotateCcw, Headset } from "lucide-react";

const benefits = [
    {
        icon: ShieldCheck,
        title: "Authenticity Guaranteed",
        description: "Certificate of authenticity with every purchase",
    },
    {
        icon: Truck,
        title: "Free Shipping",
        description: "Complimentary delivery on orders over $500",
    },
    {
        icon: RotateCcw,
        title: "30-Day Returns",
        description: "Risk-free returns within 30 days of delivery",
    },
    {
        icon: Headset,
        title: "Expert Support",
        description: "Dedicated specialists available 7 days a week",
    },
];

export default function CartBenefits() {
    return (
        <div className="py-12 bg-[#F6F1EB] mt-12 rounded-lg">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <div className="mb-4 p-3 bg-[#D4AF37] text-white rounded-full bg-opacity-90">
                                <benefit.icon size={24} strokeWidth={1.5} className="text-primary-900" />
                            </div>
                            <h3 className="text-lg font-serif text-primary mb-2">
                                {benefit.title}
                            </h3>
                            <p className="text-sm text-gray-500 max-w-[200px]">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
