"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const links = [
        { href: "/legal/terms", label: "Terms of Service" },
        { href: "/legal/privacy", label: "Privacy Policy" },
    ];

    return (
        <main className="min-h-screen flex flex-col bg-white">
            <Header />

            <div className="flex-1 container mx-auto px-4 py-12 md:py-16">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 lg:gap-16">
                    {/* Sidebar */}
                    <aside className="w-full md:w-64 flex-shrink-0">
                        <nav className="sticky top-24 space-y-1">
                            <h3 className="font-serif text-lg text-primary mb-4 px-3">Legal</h3>
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={clsx(
                                        "block px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                        pathname === link.href
                                            ? "bg-[#F9F4EC] text-primary"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </aside>

                    {/* Content */}
                    <div className="flex-1 min-w-0 prose prose-stone max-w-3xl">
                        {children}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
