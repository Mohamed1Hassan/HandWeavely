'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Menu, User, Heart, Info } from 'lucide-react';
import { UserButton, SignedIn, SignedOut, useUser } from "@clerk/nextjs";
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { cn } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

import MobileMenu from './MobileMenu';
import SearchModal from './SearchModal';

interface HeaderProps {
    className?: string;
}

export default function Header({ className }: HeaderProps) {
    const t = useTranslations('Navigation');
    const pathname = usePathname();
    const router = useRouter();
    const { user } = useUser();

    const { totalItems } = useCart();
    const { totalItems: totalWishlistItems } = useWishlist();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <header className={cn("sticky top-0 z-50 bg-[#F9F4EC] border-b border-primary/5", className)}>
            <div className="container mx-auto px-6 md:px-12 h-20 flex items-center justify-between">

                {/* Left: Logo */}
                <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-primary">
                    HandWeavely
                </Link>

                {/* Center: Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-primary/80 absolute left-1/2 -translate-x-1/2">
                    <Link href="/" className="hover:text-terracotta transition-colors">{t('home')}</Link>
                    <Link href="/collections" className="hover:text-terracotta transition-colors">{t('collections')}</Link>
                    <Link href="/about" className="hover:text-terracotta transition-colors">{t('about')}</Link>
                    <Link href="/heritage" className="hover:text-terracotta transition-colors">{t('heritage')}</Link>
                    <Link href="/contact" className="hover:text-terracotta transition-colors">{t('contact')}</Link>
                    <Link href="/order-tracking" className="hover:text-terracotta transition-colors whitespace-nowrap">{t('trackOrder')}</Link>
                    {/* Admin Link */}
                    {user?.publicMetadata?.role === 'admin' && (
                        <Link href="/admin" className="px-3 py-1 bg-primary text-white text-xs rounded-full hover:bg-terracotta transition-colors">
                            Admin
                        </Link>
                    )}
                </nav>

                {/* Right: Icons */}
                <div className="flex items-center gap-6 text-primary/70">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="hidden md:block hover:text-primary transition-colors"
                            aria-label={t('search')}
                        >
                            <Search className="w-5 h-5" aria-hidden="true" />
                        </button>

                        <div className="hidden md:flex items-center gap-4">
                            <SignedIn>
                                <UserButton afterSignOutUrl="/" />
                            </SignedIn>
                            <SignedOut>
                                <Link href="/login" className="hover:text-primary transition-colors" aria-label="Sign in to your account">
                                    <User className="w-5 h-5" aria-hidden="true" />
                                </Link>
                            </SignedOut>
                            <Link href="/wishlist" className="hover:text-primary transition-colors relative" aria-label="View Wishlist">
                                <Heart className="w-5 h-5" aria-hidden="true" />
                                {totalWishlistItems > 0 && (
                                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-terracotta text-white text-[9px] flex items-center justify-center rounded-full font-medium">
                                        {totalWishlistItems}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>

                    <Link href="/cart" className="p-2 -mr-2 md:mr-0 hover:text-terracotta transition-colors relative" aria-label={t('cart')}>
                        <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                        {totalItems > 0 && (
                            <span className="absolute top-0 right-0 w-4 h-4 bg-terracotta text-white text-[10px] flex items-center justify-center rounded-full font-medium">
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    {/* Mobile Menu */}
                    <MobileMenu />

                    {/* Global Search Modal */}
                    <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
                </div>
            </div>
        </header>
    );
}
