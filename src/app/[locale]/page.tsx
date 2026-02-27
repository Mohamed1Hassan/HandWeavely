import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import FeaturedCollections from "@/components/FeaturedCollections";
import CraftStory from "@/components/CraftStory";
import FeaturedPieces from "@/components/FeaturedPieces";
import HomeTestimonials from "@/components/HomeTestimonials";
import Newsletter from "@/components/Newsletter";
import ProductCarousel from "@/components/ui/ProductCarousel";
import { getProducts, getFeaturedProducts, getNewArrivals } from "@/lib/sanityQueries";
import { Product } from "@/types";
import ErrorBoundary from "@/components/ErrorBoundary";
import { getTranslations } from 'next-intl/server';

import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'HandWeavely | Premium Handwoven Egyptian Rugs',
    description: 'Discover the artistry of handwoven Egyptian rugs. Authentic, durable, and masterfully crafted traditional designs for modern homes.',
    openGraph: {
        title: 'HandWeavely | Premium Handwoven Egyptian Rugs',
        description: 'Authentic handmade Egyptian rugs, crafted by master artisans.',
        images: ['/assets/hero_new.jpg'],
    },
};

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
    const t = await getTranslations('HomePage');

    // Fetch homepage sections independently from CMS flags
    let newArrivals: Product[] = [];
    let featuredPieces: Product[] = [];
    try {
        [newArrivals, featuredPieces] = await Promise.all([
            getNewArrivals(6),
            getFeaturedProducts(3),
        ]);
    } catch (error) {
        console.error("Failed to fetch homepage products:", error);
    }

    return (
        <main className="min-h-screen flex flex-col">
            <Header />

            {/* Hero Section */}
            <Hero
                imageSrc="/assets/hero_new.jpg"
                title={t('title')}
                subtitle={t('subtitle')}
            />

            {/* Featured Collections */}
            <FeaturedCollections />

            {/* New Arrivals Carousel */}
            <ErrorBoundary name="New Arrivals Carousel">
                <ProductCarousel products={newArrivals} title={t('newArrivals')} />
            </ErrorBoundary>

            {/* Craft Story Section */}
            <CraftStory />

            {/* Featured Pieces */}
            <ErrorBoundary name="Featured Pieces">
                <FeaturedPieces products={featuredPieces} title={t('featuredPieces')} />
            </ErrorBoundary>

            {/* Testimonials */}
            <HomeTestimonials />

            {/* Newsletter */}
            <Newsletter />

            <Footer />
        </main>
    );
}
