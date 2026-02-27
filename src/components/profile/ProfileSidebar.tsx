'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LogoutModal } from './LogoutModal';

interface NavItem {
    label: string;
    href: string;
}

const navItems: NavItem[] = [
    { label: 'PROFILE DETAILS', href: '/profile' },
    { label: 'ORDERS', href: '/profile/orders' },
    { label: 'ADDRESSES', href: '/profile/addresses' },
    { label: 'WISHLIST', href: '/profile/wishlist' },
    { label: 'SETTINGS', href: '/profile/settings' },
    { label: 'LOGOUT', href: '/logout' },
];

export function ProfileSidebar({ className }: { className?: string }) {
    const pathname = usePathname();
    const activeLabel = navItems.find(item => item.href === pathname)?.label || (pathname === '/profile' ? 'PROFILE DETAILS' : '');
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const handleNavClick = (e: React.MouseEvent, href: string) => {
        if (href === '/logout') {
            e.preventDefault();
            setIsLogoutModalOpen(true);
        }
    };

    return (
        <div className={cn("w-full md:w-64 space-y-12", className)}>
            <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={cn(
                            "text-sm font-medium tracking-wide py-1 pl-4 border-l-2 transition-colors",
                            item.label === activeLabel
                                ? "border-[#C28562] text-[#C28562]"
                                : "border-transparent text-gray-500 hover:text-gray-900"
                        )}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>

            <LogoutModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
            />

            <div className="bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg text-[#2B2B2B] mb-2">Need Assistance?</h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                    Our team is here to help with any questions about your orders or account.
                </p>
                <Link
                    href="/contact"
                    className="text-xs font-bold text-[#C28562] tracking-widest hover:underline"
                >
                    CONTACT SUPPORT
                </Link>
            </div>
        </div>
    );
}
