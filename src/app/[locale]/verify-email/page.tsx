'use client';

import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { Mail } from 'lucide-react';

export default function VerifyEmailPage() {
    return (
        <AuthLayout
            title="Check Your Email"
            subtitle="We've sent a verification link to your email address."
            imageSrc="/assets/artisanal_weaving_texture.png"
        >
            <div className="w-12 h-1 bg-[#C28562]/30 mb-8"></div>

            <div className="flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-16 h-16 bg-[#F9F6F3] rounded-full flex items-center justify-center mb-2">
                    <Mail className="w-8 h-8 text-[#C28562]" />
                </div>

                <p className="text-gray-600">
                    Click the link in the email to verify your account. If you don't see the email, check your spam folder.
                </p>

                <div className="w-full space-y-4">
                    <button
                        className="w-full bg-[#2B2B2B] text-white py-4 text-sm font-bold tracking-widest hover:bg-black transition-colors uppercase shadow-sm"
                        onClick={() => alert("Verification email resent!")}
                    >
                        Resend Verification Email
                    </button>

                    <Link
                        href="/login"
                        className="inline-block text-sm font-bold text-[#C28562] border-b-2 border-transparent hover:border-[#C28562] transition-colors tracking-wide uppercase"
                    >
                        Back to Login
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}
