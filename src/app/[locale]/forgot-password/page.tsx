'use client';

import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function ForgotPasswordPage() {
    return (
        <AuthLayout
            title="Reset Password"
            subtitle="Enter your email to receive reset instructions."
            imageSrc="/assets/artisanal_weaving_texture.png"
        >
            <div className="w-12 h-1 bg-[#C28562]/30 mb-8"></div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="w-full px-4 py-3 bg-white border border-[#E5E0D8] focus:border-[#C28562] focus:ring-1 focus:ring-[#C28562] outline-none transition-all placeholder:text-gray-400 rounded-sm"
                        placeholder="you@example.com"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-[#2B2B2B] text-white py-4 text-sm font-bold tracking-widest hover:bg-black transition-colors uppercase shadow-sm"
                >
                    Send Reset Link
                </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                <p className="text-sm text-gray-500 mb-4">Remember your password?</p>
                <Link
                    href="/login"
                    className="inline-block text-sm font-bold text-[#C28562] border-b-2 border-transparent hover:border-[#C28562] transition-colors tracking-wide uppercase"
                >
                    Back to Login
                </Link>
            </div>
        </AuthLayout>
    );
}
