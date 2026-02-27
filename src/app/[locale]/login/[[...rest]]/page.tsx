'use client';

import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { SignIn } from '@clerk/nextjs';

export default function LoginPage() {
    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Please sign in to access your account."
            imageSrc="/assets/artisanal_weaving_texture.png"
        >
            <div className="w-12 h-1 bg-[#C28562]/30 mb-8"></div>
            <div className="flex justify-center w-full">
                <SignIn />
            </div>
        </AuthLayout>
    );
}
