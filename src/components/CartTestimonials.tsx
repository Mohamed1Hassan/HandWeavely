"use client";

import { Star, User } from "lucide-react";

const testimonials = [
    {
        quote: "The quality and authenticity exceeded my expectations. The Persian rug I purchased is absolutely stunning and has become the centerpiece of our living room. The entire process was seamless.",
        name: "Sarah Mitchell",
        role: "Interior Designer, New York",
    },
    {
        quote: "I've been collecting rugs for over 20 years, and HandWeavely offers some of the finest pieces I've encountered. Their knowledge and customer service are exceptional. Highly recommended!",
        name: "Michael Chen",
        role: "Art Collector, San Francisco",
    },
    {
        quote: "The Moroccan Berber rug arrived beautifully packaged with a certificate of authenticity. It's clear that each piece is carefully curated. The craftsmanship is extraordinary.",
        name: "Emma Thompson",
        role: "Homeowner, London",
    },
];

export default function CartTestimonials() {
    return (
        <div className="py-16 bg-[#F9F7F2] border-t border-gray-100">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-serif text-primary mb-3">What Our Collectors Say</h2>
                    <p className="text-gray-500">
                        Join thousands of satisfied customers worldwide
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full"
                        >
                            <div className="flex gap-1 text-[#D4AF37] mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>

                            <blockquote className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow italic">
                                "{testimonial.quote}"
                            </blockquote>

                            <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-50">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                                    <User size={20} />
                                </div>
                                <div>
                                    <p className="font-serif text-primary text-sm font-medium">{testimonial.name}</p>
                                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
