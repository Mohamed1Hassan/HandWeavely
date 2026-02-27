'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Menu } from 'lucide-react';
import { clsx } from 'clsx';
import { usePathname } from 'next/navigation';
import { SignedIn, SignedOut } from '@clerk/nextjs';
import { useTranslations } from 'next-intl';

export default function MobileMenu() {
    const t = useTranslations('Navigation');
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    // Close menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const links = [
        { href: `/`, label: t('home') },
        { href: `/collections`, label: t('collections') },
        { href: `/about`, label: t('about') },
        { href: `/heritage`, label: t('heritage') },
        { href: `/contact`, label: t('contact') },
    ];

    return (
        <div className="md:hidden">
            <button
                onClick={() => setIsOpen(true)}
                className="p-2 text-primary"
                aria-label="Open Menu"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* Overlay */}
            <div
                className={clsx(
                    "fixed inset-0 bg-black/50 z-50 transition-opacity duration-300",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setIsOpen(false)}
            />

            {/* Sidebar */}
            <div
                className={clsx(
                    "fixed top-0 right-0 h-full w-[80%] max-w-sm bg-[#F9F4EC] z-50 shadow-xl transition-transform duration-300 ease-in-out",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="h-full flex flex-col p-6">
                    <div className="flex justify-between items-center mb-8">
                        <Link href="/" className="font-serif text-xl font-bold text-primary">
                            HandWeavely
                        </Link>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 text-primary/70 hover:text-primary transition-colors"
                            aria-label="Close Menu"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-2 overflow-y-auto">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={clsx(
                                    "block py-3 px-4 text-lg font-medium rounded-sm transition-colors",
                                    pathname === link.href
                                        ? "bg-[#E5E0D8]/50 text-terracotta"
                                        : "text-primary/80 hover:bg-[#E5E0D8]/30 hover:text-primary"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}

                        <SignedIn>
                            <Link href="/profile" className="block py-3 px-4 text-lg font-medium text-primary/80 hover:bg-[#E5E0D8]/30 hover:text-primary">
                                My Account
                            </Link>
                            <Link href="/profile/wishlist" className="block py-3 px-4 text-lg font-medium text-primary/80 hover:bg-[#E5E0D8]/30 hover:text-primary">
                                Wishlist
                            </Link>
                        </SignedIn>
                        <SignedOut>
                            <Link href="/login" className="block py-3 px-4 text-lg font-medium text-primary/80 hover:bg-[#E5E0D8]/30 hover:text-primary">
                                Sign In
                            </Link>
                            <Link href="/register" className="block py-3 px-4 text-lg font-medium text-primary/80 hover:bg-[#E5E0D8]/30 hover:text-primary">
                                Create Account
                            </Link>
                        </SignedOut>
                    </nav>

                    <div className="pt-8 border-t border-[#E5E0D8] mt-4">
                        <p className="text-xs text-center text-primary/50">
                            © {new Date().getFullYear()} HandWeavely. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
