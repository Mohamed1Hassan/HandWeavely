'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { clsx } from 'clsx';

type FAQItem = {
    question: string;
    answer: string;
};

type FAQCategory = {
    name: string;
    items: FAQItem[];
};

const faqs: FAQCategory[] = [
    {
        name: 'Orders & Shipping',
        items: [
            {
                question: 'How long will it take to receive my order?',
                answer: 'Standard shipping inside Cairo takes 2-3 business days. For other governorates, it may take 4-6 business days. International shipping varies by location.'
            },
            {
                question: 'Can I change my shipping address after placing an order?',
                answer: 'We process orders quickly, but if you contact us within 2 hours of placing your order, we can usually update the address. Please contact customer support immediately.'
            },
            {
                question: 'Do you ship internationally?',
                answer: 'Yes, we ship to select countries worldwide. Shipping costs and times will be calculated at checkout.'
            }
        ]
    },
    {
        name: 'Returns & Exchanges',
        items: [
            {
                question: 'What is your return policy?',
                answer: 'We accept returns within 14 days of delivery. Items must be unused, in original packaging, and with all tags attached. Customized items cannot be returned.'
            },
            {
                question: 'How do I initiate a return?',
                answer: 'To initiate a return, please log in to your account, go to "My Orders", and select the item you wish to return. Follow the instructions provided.'
            }
        ]
    },
    {
        name: 'Products & Care',
        items: [
            {
                question: 'Are your products handmade?',
                answer: 'Yes, all our products are legitimately handmade by skilled artisans using traditional weaving techniques.'
            },
            {
                question: 'How do I care for my woven items?',
                answer: 'We recommend spot cleaning or gentle hand washing with cold water and mild detergent. Do not bleach or tumble dry. Lay flat to dry.'
            }
        ]
    }
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<string | null>(null);

    const toggleAccordion = (index: string) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7]">
            {/* Header */}
            <div className="relative bg-[#2B2B2B] text-white py-20 px-6">
                <div className="absolute inset-0 bg-[url('/assets/artisanal_weaving_dark.png')] opacity-20 bg-cover bg-center"></div>
                <div className="relative max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-serif mb-4 tracking-wide">Help Center</h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto font-light">
                        Find answers to common questions about our products, shipping, and policies.
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-3xl mx-auto px-6 py-16">
                {faqs.map((category, catIndex) => (
                    <div key={catIndex} className="mb-12 last:mb-0">
                        <h2 className="text-2xl font-serif text-[#2B2B2B] mb-6 border-b border-[#E5E0D8] pb-2">
                            {category.name}
                        </h2>
                        <div className="space-y-4">
                            {category.items.map((item, itemIndex) => {
                                const uniqueId = `${catIndex}-${itemIndex}`;
                                const isOpen = openIndex === uniqueId;

                                return (
                                    <div
                                        key={itemIndex}
                                        className="bg-white border border-[#E5E0D8] rounded-sm overflow-hidden transition-all duration-200"
                                    >
                                        <button
                                            onClick={() => toggleAccordion(uniqueId)}
                                            className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
                                        >
                                            <span className="font-medium text-[#2B2B2B] text-lg">{item.question}</span>
                                            {isOpen ? (
                                                <ChevronUp className="w-5 h-5 text-[#C28562]" />
                                            ) : (
                                                <ChevronDown className="w-5 h-5 text-gray-400" />
                                            )}
                                        </button>
                                        <div
                                            className={clsx(
                                                'overflow-hidden transition-all duration-300 ease-in-out',
                                                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                            )}
                                        >
                                            <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-transparent">
                                                {item.answer}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}

                <div className="mt-16 bg-[#F5F5F0] p-8 rounded-sm text-center border border-[#E5E0D8]">
                    <HelpCircle className="w-10 h-10 text-[#C28562] mx-auto mb-4" />
                    <h3 className="text-xl font-medium text-[#2B2B2B] mb-2">Still have questions?</h3>
                    <p className="text-gray-600 mb-6">
                        We are here to help. Contact our support team for further assistance.
                    </p>
                    <a
                        href="/contact"
                        className="inline-block bg-[#2B2B2B] text-white px-8 py-3 text-sm font-bold tracking-widest hover:bg-black transition-colors uppercase"
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </div>
    );
}
