'use client';

import { Star } from 'lucide-react';

const TESTIMONIALS = [
    {
        id: 1,
        text: "The craftsmanship is simply stunning. The rug I purchased transformed my living room completely. You can feel the history and love in every knot.",
        author: "Eleanor P.",
        location: "New York, NY",
        rating: 5
    },
    {
        id: 2,
        text: "I've been looking for authentic Moroccan textiles for years. HandWeavely's collection is curated with such taste and respect for the artisans.",
        author: "Marcus T.",
        location: "Austin, TX",
        rating: 5
    },
    {
        id: 3,
        text: "Shipping was incredibly fast, and the packaging was beautiful. It felt like receiving a gift. Highly recommend for unique home decor.",
        author: "Sarah L.",
        location: "London, UK",
        rating: 5
    }
];

export default function HomeTestimonials() {
    return (
        <section className="py-24 bg-[#F9F4EC]">
            <div className="container mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-3xl md:text-4xl text-[#2B2B2B] mb-4">Stories from Our Community</h2>
                    <div className="w-16 h-0.5 bg-[#C28562] mx-auto opacity-60"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {TESTIMONIALS.map((item) => (
                        <div key={item.id} className="text-center px-4">
                            <div className="flex justify-center gap-1 text-[#C28562] mb-6">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-current" />
                                ))}
                            </div>
                            <blockquote className="font-serif text-xl text-[#2B2B2B] leading-relaxed mb-8 italic">
                                "{item.text}"
                            </blockquote>
                            <div>
                                <p className="font-bold text-sm tracking-widest text-[#2B2B2B] uppercase mb-1">
                                    {item.author}
                                </p>
                                <p className="text-xs text-gray-500 font-medium">
                                    {item.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
