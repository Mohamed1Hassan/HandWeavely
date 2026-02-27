"use client";

import { Brush, Droplets, Sun, Sparkles, Download } from "lucide-react";

const careTips = [
    {
        icon: Brush,
        title: "Regular Cleaning",
        description: "Vacuum gently once a week using low suction. Rotate your rug every 6 months for even wear.",
    },
    {
        icon: Droplets,
        title: "Spill Management",
        description: "Blot spills immediately with a clean cloth. Avoid rubbing. Use mild soap and water for stains.",
    },
    {
        icon: Sun,
        title: "Sun Protection",
        description: "Protect from direct sunlight to prevent fading. Use window treatments during peak sun hours.",
    },
    {
        icon: Sparkles,
        title: "Professional Care",
        description: "Have your rug professionally cleaned every 2-3 years to maintain its beauty and integrity.",
    },
];

export default function CartCareGuide() {
    return (
        <div className="py-16 bg-white border-t border-gray-100">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-serif text-primary mb-3">Caring for Your Treasures</h2>
                    <p className="text-gray-500">
                        Expert tips to preserve the beauty and longevity of your handwoven rugs
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {careTips.map((tip, index) => (
                        <div
                            key={index}
                            className="flex gap-4 p-6 border border-gray-100 rounded-lg hover:border-[#D4AF37]/30 hover:bg-[#F9F7F2] transition-colors"
                        >
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white">
                                    <tip.icon size={18} />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-serif text-lg text-primary mb-2">{tip.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    {tip.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <button className="inline-flex items-center gap-2 text-[#A65A3A] font-medium hover:text-[#8c4830] transition-colors text-sm border-b border-[#A65A3A] pb-0.5 hover:border-[#8c4830]">
                        Download Complete Care Guide
                        <Download size={14} />
                    </button>
                </div>
            </div>
        </div>
    );
}
