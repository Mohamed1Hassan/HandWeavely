"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        question: "How long does it take to create a handmade rug?",
        answer: "Each rug is meticulously handwoven by skilled artisans. Depending on the size and complexity of the design, the creation process typically takes between 8 to 12 weeks. For custom commissions, we'll provide you with a detailed timeline during the consultation phase."
    },
    {
        question: "What materials are used in your rugs?",
        answer: "We use only the finest natural materials, including premium wool, silk, and organic cotton. All fibers are ethically sourced and hand-dyed using traditional techniques with natural and low-impact dyes to achieve our signature warm, vintage-inspired color palette."
    },
    {
        question: "Do you ship internationally?",
        answer: "Yes, we ship our handcrafted rugs worldwide. Each rug is carefully packaged to ensure it arrives in perfect condition. International shipping rates and delivery times vary by location. Please contact us for a detailed shipping quote and estimated delivery time for your specific destination."
    },
    {
        question: "Can I request a custom size or color?",
        answer: "Absolutely! Custom commissions are one of our specialties. We can create rugs in any size, shape, and color to perfectly match your space. Our design team will work closely with you to bring your vision to life, providing samples and sketches throughout the process."
    },
    {
        question: "How do I care for my handmade rug?",
        answer: "Proper care will ensure your rug remains beautiful for generations. We recommend regular vacuuming (without the beater bar), professional cleaning every 1-2 years, and rotating the rug periodically to ensure even wear. Detailed care instructions are included with every purchase."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 px-4 md:px-12 bg-white">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-4xl text-[#3A2D28] mb-4">Frequently Asked Questions</h2>
                    <p className="text-gray-500 font-light">
                        Find answers to common questions about our rugs and process
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-gray-100 last:border-0">
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full flex justify-between items-center py-6 text-left focus:outline-none group"
                            >
                                <span className={`font-serif text-xl ${openIndex === index ? 'text-[#8B735B]' : 'text-[#3A2D28]'} transition-colors duration-300`}>
                                    {faq.question}
                                </span>
                                <span className="text-[#8B735B] transform transition-transform duration-300">
                                    {openIndex === index ? (
                                        <Minus className="w-5 h-5" />
                                    ) : (
                                        <Plus className="w-5 h-5" />
                                    )}
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-64 opacity-100 mb-6' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <p className="text-gray-500 font-light leading-relaxed pr-8">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
