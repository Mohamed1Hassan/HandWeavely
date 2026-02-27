'use client';

import Link from 'next/link';
import { AuthLayout } from '@/components/auth/AuthLayout';

export default function ResetPasswordPage() {
    return (
        <AuthLayout
            title="New Password"
            subtitle="Create a new secure password for your account."
            imageSrc="/assets/artisanal_weaving_texture.png"
        >
            <div className="w-12 h-1 bg-[#C28562]/30 mb-8"></div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                        New Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="new-password"
                        required
                        className="w-full px-4 py-3 bg-white border border-[#E5E0D8] focus:border-[#C28562] focus:ring-1 focus:ring-[#C28562] outline-none transition-all placeholder:text-gray-400 rounded-sm"
                        placeholder="••••••••"
                    />
                </div>

                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                        Confirm Password
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                        className="w-full px-4 py-3 bg-white border border-[#E5E0D8] focus:border-[#C28562] focus:ring-1 focus:ring-[#C28562] outline-none transition-all placeholder:text-gray-400 rounded-sm"
                        placeholder="••••••••"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-[#2B2B2B] text-white py-4 text-sm font-bold tracking-widest hover:bg-black transition-colors uppercase shadow-sm"
                >
                    Reset Password
                </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-100 text-center">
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
