import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Truck, ShieldCheck } from 'lucide-react';
import AddToCartButton from "@/components/AddToCartButton";
import { getProductById, getProducts, getReviews, getRelatedProducts } from "@/lib/sanityQueries";
import ReviewList from "@/components/ReviewList";
import ReviewForm from "@/components/ReviewForm";
import ProductCarousel from "@/components/ui/ProductCarousel";
import RecentlyViewedTracker from "@/components/RecentlyViewedTracker";
import { notFound } from "next/navigation";
import { ProductCardSkeleton, ProductCarouselSkeleton, Skeleton } from "@/components/ui/Skeletons";

export const revalidate = 60;

import { Metadata, ResolvingMetadata } from 'next';

export async function generateMetadata(
    { params }: { params: { id: string } },
    parent: ResolvingMetadata
): Promise<Metadata> {
    const product = await getProductById(params.id);

    if (!product) {
        return {
            title: 'Product Not Found',
        };
    }

    const previousImages = (await parent).openGraph?.images || [];

    return {
        title: `${product.title} | HandWeavely`,
        description: product.description || `Buy ${product.title}, a handmade ${product.category} rug.`,
        openGraph: {
            images: [product.image, ...previousImages],
            title: product.title,
            description: product.description,
            type: 'website',
        },
    };
}

async function ReviewsSection({ productId }: { productId: string }) {
    const reviews = await getReviews(productId);
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-24">
            <ReviewList reviews={reviews} />
            <ReviewForm productId={productId} />
        </div>
    );
}

async function RelatedProductsSection({ category, id, material }: { category: string, id: string, material: string }) {
    const relatedProducts = await getRelatedProducts(category, id, material);
    if (relatedProducts.length === 0) return null;
    return (
        <div className="mt-24 border-t border-black/5 pt-16">
            <ProductCarousel products={relatedProducts} title="You May Also Like" />
        </div>
    );
}

export default async function ProductDetail({ params }: { params: { id: string } }) {
    const product = await getProductById(params.id);
    if (!product) notFound();

    const jsonLd = {
        '@context': 'https://schema.org/',
        '@type': 'Product',
        name: product.title,
        image: product.image,
        description: product.description || `Handwoven ${product.category} rug by Egyptian artisans.`,
        brand: { '@type': 'Brand', name: 'HandWeavely' },
        offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: product.discountPrice ?? product.price,
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: 'HandWeavely' },
        },
    };

    return (
        <main className="min-h-screen bg-cream">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />

            <div className="container mx-auto px-4 md:px-6 py-12 text-primary">
                <RecentlyViewedTracker product={product} />
                <Link href="/collections" className="inline-flex items-center text-sm text-primary/50 hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Collections
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Gallery */}
                    <div className="space-y-4">
                        <div className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden rounded-sm border border-black/5">
                            <Image src={product.image} alt={product.title} fill className="object-cover" priority />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative aspect-square bg-gray-100 rounded-sm overflow-hidden border border-black/5">
                                <Image src={product.image} alt="Detail texture" fill className="object-cover hover:scale-110 transition-transform origin-center" />
                            </div>
                            <div className="relative aspect-square bg-gray-100 rounded-sm overflow-hidden border border-black/5">
                                <Image src={product.image} alt="Artisan detail" fill className="object-cover hover:scale-110 transition-transform origin-bottom" />
                            </div>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col h-full justify-center">
                        <h1 className="font-serif text-4xl md:text-5xl text-primary mb-2">{product.title}</h1>
                        <p className="text-lg text-primary/60 mb-6">{product.dimensions} • {product.category} • {product.material}</p>

                        {product.discountPrice && product.discountPrice < product.price ? (
                            <div className="flex items-center gap-4 mb-8">
                                <p className="text-3xl font-medium text-terracotta font-serif">${product.discountPrice.toLocaleString()}</p>
                                <p className="text-xl text-primary/40 line-through">${product.price.toLocaleString()}</p>
                                <span className="bg-terracotta text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
                                    Sale
                                </span>
                            </div>
                        ) : (
                            <p className="text-3xl font-medium text-accent mb-8">${product.price.toLocaleString()}</p>
                        )}

                        <div className="prose prose-sm text-primary/70 mb-10">
                            <p>{product.description || "A masterpiece of handwoven artistry, featuring intricate patterns and premium natural fibers."}</p>
                        </div>

                        <div className="space-y-6 border-t border-primary/10 pt-8">
                            <AddToCartButton product={product} />

                            <div className="flex flex-col gap-3 text-sm text-primary/60">
                                <div className="flex items-center gap-3">
                                    <Truck className="w-5 h-5 text-accent" />
                                    <span>Free worldwide shipping on orders over $2000</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <ShieldCheck className="w-5 h-5 text-accent" />
                                    <span>Authenticity guaranteed. Handwoven in Egypt.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Suspense fallback={
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-24">
                        <div className="space-y-4"><Skeleton className="h-64 w-full" /></div>
                        <div className="space-y-4"><Skeleton className="h-64 w-full" /></div>
                    </div>
                }>
                    <ReviewsSection productId={params.id} />
                </Suspense>

                <Suspense fallback={<ProductCarouselSkeleton title="You May Also Like" />}>
                    <RelatedProductsSection category={product.category} id={product.id} material={product.material} />
                </Suspense>
            </div>

            <Footer />
        </main>
    );
}

export async function generateStaticParams() {
    const products = await getProducts();
    const paths = [];

    for (const product of products) {
        paths.push({ id: product.id });
        if (product.slug) {
            paths.push({ id: product.slug });
        }
    }

    return paths;
}
