import { Suspense } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "../globals.css";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import { WishlistProvider } from "@/context/WishlistContext";
import NavigationLoader from "@/components/ui/NavigationLoader";
import Analytics from "@/components/Analytics";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: 'swap',
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: 'swap',
});

export const metadata: Metadata = {
    title: "HandWeavely | Premium Handmade Rugs",
    description: "Authentic handwoven rugs crafted by Egyptian artisans.",
    manifest: "/manifest.json",
    alternates: {
        canonical: '/',
        languages: {
            'en-US': '/en',
            'ar-SA': '/ar',
        },
    },
};

export default async function RootLayout({
    children,
    params: { locale }
}: {
    children: React.ReactNode;
    params: { locale: string };
}) {
    // Providing all messages to the client
    // side is the easiest way to get started
    const messages = await getMessages();
    const direction = 'ltr';

    return (
        <ClerkProvider
            appearance={{
                variables: { colorPrimary: '#C28562' }
            }}
        >
            <html lang={locale} dir={direction}>
                <body
                    className={`${playfair.variable} ${inter.variable} antialiased font-sans bg-cream text-primary`}
                >
                    <NextIntlClientProvider messages={messages}>
                        <WishlistProvider>
                            <CartProvider>
                                <ToastProvider>
                                    <Suspense fallback={null}>
                                        <NavigationLoader />
                                    </Suspense>
                                    {children}
                                </ToastProvider>
                            </CartProvider>
                        </WishlistProvider>
                    </NextIntlClientProvider>
                    <Analytics />
                </body>
            </html>
        </ClerkProvider>
    );
}
