'use client';

import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { SignUp } from '@clerk/nextjs';

export default function RegisterPage() {
    return (
        <AuthLayout
            title="Create Account"
            subtitle="Join our community of art lovers."
            imageSrc="/assets/artisanal_weaving_texture.png"
        >
            <div className="w-12 h-1 bg-[#C28562]/30 mb-8"></div>
            <div className="flex justify-center w-full">
                <SignUp />
            </div>
        </AuthLayout>
    );
}
