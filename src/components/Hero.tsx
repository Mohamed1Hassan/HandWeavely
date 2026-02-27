'use client';

import Image from 'next/image';
import Link from 'next/link';
import FadeIn from './animations/FadeIn';

interface HeroProps {
    imageSrc: string;
    title?: string;
    subtitle?: string;
    ctaText?: string;
    ctaLink?: string;
}

export default function Hero({
    imageSrc,
    title,
    subtitle = "Discover authentic Egyptian rugs crafted by master artisans. Each piece tells a story of tradition, heritage, and uncompromising quality.",
    ctaText = "Explore Collection",
    ctaLink = "/collections"
}: HeroProps) {

    return (
        <section className="relative h-[80vh] md:h-[90vh] w-full overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={imageSrc}
                    alt="Handwoven Rug Lifestyle"
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                />
                {/* Overlay - Subtle darkening for text readability if needed */}
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 md:px-12 h-full flex flex-col justify-center">
                <FadeIn delay={0.2} className="max-w-3xl space-y-8 pt-12">
                    <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-white drop-shadow-md">
                        {title ? (
                            <span className="block text-[#F9F4EC]">{title}</span>
                        ) : (
                            <>
                                <span className="block text-[#F9F4EC]">Heirloom</span>
                                <span className="block text-[#C49A6C] opacity-95">Handwoven</span>
                                <span className="block text-[#F9F4EC]">Artistry</span>
                            </>
                        )}
                    </h1>

                    <FadeIn delay={0.4} direction="up">
                        <p className="text-lg md:text-xl text-white/95 font-light max-w-lg leading-relaxed drop-shadow-sm tracking-wide">
                            {subtitle}
                        </p>
                    </FadeIn>

                    <FadeIn delay={0.6} direction="up">
                        <div className="pt-6">
                            <Link
                                href={ctaLink}
                                className="inline-block bg-[#C49A6C] hover:bg-[#B0895E] text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                {ctaText}
                            </Link>
                        </div>
                    </FadeIn>
                </FadeIn>
            </div>
        </section>
    );
}
