'use client';

import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Footer() {
    const t = useTranslations('Footer');

    return (
        <footer className="bg-[#2B2B2B] pt-20 pb-12 px-6">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-white block">
                            HandWeavely
                        </Link>
                        <p className="text-white/50 font-light leading-relaxed max-w-xs text-sm">
                            {t('description')}
                        </p>
                    </div>

                    {/* Collections */}
                    <div>
                        <h4 className="font-bold text-white mb-6 text-sm tracking-wider uppercase">{t('collections')}</h4>
                        <ul className="space-y-4 text-white/50 font-light text-sm">
                            <li><Link href="/collections?style=persian" className="hover:text-[#C49A6C] transition-colors">{t('links.persian')}</Link></li>
                            <li><Link href="/collections?style=moroccan" className="hover:text-[#C49A6C] transition-colors">{t('links.moroccan')}</Link></li>
                            <li><Link href="/collections?style=vintage" className="hover:text-[#C49A6C] transition-colors">{t('links.vintage')}</Link></li>
                            <li><Link href="/collections?style=modern" className="hover:text-[#C49A6C] transition-colors">{t('links.modern')}</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-bold text-white mb-6 text-sm tracking-wider uppercase">{t('company')}</h4>
                        <ul className="space-y-4 text-white/50 font-light text-sm">
                            <li><Link href="/about" className="hover:text-[#C49A6C] transition-colors">About</Link></li>
                            <li><Link href="/heritage" className="hover:text-[#C49A6C] transition-colors">Heritage</Link></li>
                            <li><Link href="/artisans" className="hover:text-[#C49A6C] transition-colors">{t('links.artisans')}</Link></li>
                            <li><Link href="/contact" className="hover:text-[#C49A6C] transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="font-bold text-white mb-6 text-sm tracking-wider uppercase">{t('connect')}</h4>
                        <div className="flex gap-4 text-white/50">
                            <a href="#" className="hover:text-[#C49A6C] transition-colors" aria-label="Instagram" rel="noopener noreferrer"><Instagram className="w-5 h-5" aria-hidden="true" /></a>
                            <a href="#" className="hover:text-[#C49A6C] transition-colors" aria-label="Facebook" rel="noopener noreferrer"><Facebook className="w-5 h-5" aria-hidden="true" /></a>
                            <a href="#" className="hover:text-[#C49A6C] transition-colors" aria-label="Twitter" rel="noopener noreferrer"><Twitter className="w-5 h-5" aria-hidden="true" /></a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 text-center text-sm text-white/30 font-light">
                    <p>© {new Date().getFullYear()} HandWeavely. {t('rights')}</p>
                </div>
            </div>
        </footer>
    );
}
