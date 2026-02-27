'use client';

import Image from 'next/image';
import Link from 'next/link';

interface AuthLayoutProps {
    children: React.ReactNode;
    imageSrc?: string;
    title: string;
    subtitle?: string;
}

export function AuthLayout({
    children,
    imageSrc = "/assets/artisanal_weaving_texture.png", // Default image
    title,
    subtitle
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white">
            {/* Left Side - Image */}
            <div className="hidden md:block w-1/2 relative bg-[#F9F4EC]">
                <Image
                    src={imageSrc}
                    alt="HandWeavely Artisanal Rugs"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-8 left-8 z-10">
                    <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-white hover:opacity-90 transition-opacity">
                        HandWeavely
                    </Link>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-24 py-12 relative bg-[#FDFBF7]">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#C28562]"></div>

                <div className="md:hidden absolute top-8 left-6">
                    <Link href="/" className="font-serif text-xl font-bold tracking-tight text-[#2B2B2B]">
                        HandWeavely
                    </Link>
                </div>

                <div className="max-w-md w-full mx-auto">
                    <div className="mb-10 text-center md:text-left">
                        <h1 className="font-serif text-3xl md:text-4xl text-[#2B2B2B] mb-3">{title}</h1>
                        {subtitle && <p className="text-gray-500">{subtitle}</p>}
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
