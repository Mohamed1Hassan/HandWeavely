// Base shimmer element
const Shimmer = () => (
    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
);

// Base skeleton block
export const Skeleton = ({ className }: { className?: string }) => (
    <div className={`relative overflow-hidden bg-stone-300/80 rounded-sm ${className}`}>
        <Shimmer />
    </div>
);

// ─── Product Card Skeleton ────────────────────────────────────────────────────
export const ProductCardSkeleton = () => (
    <div className="flex flex-col gap-3">
        {/* Image */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-300/80 rounded-sm">
            <Shimmer />
        </div>
        {/* Title */}
        <div className="relative h-4 w-4/5 overflow-hidden bg-stone-300/80 rounded">
            <Shimmer />
        </div>
        {/* Price */}
        <div className="relative h-4 w-1/3 overflow-hidden bg-stone-300/80 rounded">
            <Shimmer />
        </div>
        {/* Size hint */}
        <div className="relative h-3 w-1/2 overflow-hidden bg-stone-200/80 rounded">
            <Shimmer />
        </div>
    </div>
);

// ─── Product Carousel Skeleton ────────────────────────────────────────────────
export const ProductCarouselSkeleton = ({ title }: { title?: string }) => (
    <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
            {title && (
                <div className="flex justify-center mb-12">
                    <div className="relative h-9 w-56 overflow-hidden bg-stone-300/80 rounded">
                        <Shimmer />
                    </div>
                </div>
            )}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {[...Array(4)].map((_, i) => (
                    <ProductCardSkeleton key={i} />
                ))}
            </div>
        </div>
    </section>
);

// ─── Collections Page Skeleton ────────────────────────────────────────────────
export const CollectionsSkeleton = () => (
    <div className="container mx-auto px-4 py-12">
        {/* Page title */}
        <div className="mb-10 text-center space-y-3">
            <div className="relative h-10 w-48 mx-auto overflow-hidden bg-stone-300/80 rounded">
                <Shimmer />
            </div>
            <div className="relative h-4 w-64 mx-auto overflow-hidden bg-stone-200/80 rounded">
                <Shimmer />
            </div>
        </div>
        {/* Filter bar */}
        <div className="flex gap-3 mb-8 overflow-hidden">
            {[...Array(4)].map((_, i) => (
                <div key={i} className="relative h-9 w-24 flex-shrink-0 overflow-hidden bg-stone-300/80 rounded-full">
                    <Shimmer />
                </div>
            ))}
        </div>
        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
            {[...Array(6)].map((_, i) => (
                <ProductCardSkeleton key={i} />
            ))}
        </div>
    </div>
);

// ─── Product Detail Page Skeleton ─────────────────────────────────────────────
export const ProductDetailSkeleton = () => (
    <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: image */}
            <div className="space-y-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-300/80 rounded-sm">
                    <Shimmer />
                </div>
                <div className="grid grid-cols-4 gap-2">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="relative aspect-square overflow-hidden bg-stone-300/80 rounded-sm">
                            <Shimmer />
                        </div>
                    ))}
                </div>
            </div>
            {/* Right: info */}
            <div className="space-y-6 pt-4">
                <div className="relative h-5 w-24 overflow-hidden bg-stone-200/80 rounded">
                    <Shimmer />
                </div>
                <div className="space-y-2">
                    <div className="relative h-9 w-3/4 overflow-hidden bg-stone-300/80 rounded">
                        <Shimmer />
                    </div>
                    <div className="relative h-9 w-1/2 overflow-hidden bg-stone-300/80 rounded">
                        <Shimmer />
                    </div>
                </div>
                <div className="relative h-8 w-32 overflow-hidden bg-stone-300/80 rounded">
                    <Shimmer />
                </div>
                <div className="space-y-2">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="relative h-4 w-full overflow-hidden bg-stone-200/80 rounded">
                            <Shimmer />
                        </div>
                    ))}
                    <div className="relative h-4 w-2/3 overflow-hidden bg-stone-200/80 rounded">
                        <Shimmer />
                    </div>
                </div>
                <div className="flex gap-3 pt-2">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="relative h-10 w-16 overflow-hidden bg-stone-300/80 rounded-sm">
                            <Shimmer />
                        </div>
                    ))}
                </div>
                <div className="relative h-14 w-full overflow-hidden bg-stone-400/60 rounded-sm">
                    <Shimmer />
                </div>
            </div>
        </div>
    </div>
);

// ─── Cart Page Skeleton ───────────────────────────────────────────────────────
export const CartSkeleton = () => (
    <div className="container mx-auto px-4 py-12">
        {/* Title */}
        <div className="relative h-9 w-40 mb-10 overflow-hidden bg-stone-300/80 rounded">
            <Shimmer />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-6">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex gap-5 py-5 border-b border-stone-200">
                        <div className="relative w-24 h-28 flex-shrink-0 overflow-hidden bg-stone-300/80 rounded-sm">
                            <Shimmer />
                        </div>
                        <div className="flex-1 space-y-3 pt-1">
                            <div className="relative h-5 w-3/4 overflow-hidden bg-stone-300/80 rounded">
                                <Shimmer />
                            </div>
                            <div className="relative h-4 w-1/3 overflow-hidden bg-stone-200/80 rounded">
                                <Shimmer />
                            </div>
                            <div className="relative h-4 w-1/4 overflow-hidden bg-stone-200/80 rounded">
                                <Shimmer />
                            </div>
                            <div className="flex items-center gap-3 pt-2">
                                <div className="relative h-8 w-24 overflow-hidden bg-stone-300/80 rounded-sm">
                                    <Shimmer />
                                </div>
                                <div className="relative h-5 w-5 overflow-hidden bg-stone-200/80 rounded">
                                    <Shimmer />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Summary panel */}
            <div className="space-y-4">
                <div className="bg-stone-100/80 rounded-sm p-6 space-y-5">
                    <div className="relative h-6 w-40 overflow-hidden bg-stone-300/80 rounded">
                        <Shimmer />
                    </div>
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex justify-between">
                            <div className="relative h-4 w-24 overflow-hidden bg-stone-200/80 rounded">
                                <Shimmer />
                            </div>
                            <div className="relative h-4 w-16 overflow-hidden bg-stone-200/80 rounded">
                                <Shimmer />
                            </div>
                        </div>
                    ))}
                    <div className="relative h-14 w-full overflow-hidden bg-stone-400/60 rounded-sm mt-4">
                        <Shimmer />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// ─── Blog Skeletons ───────────────────────────────────────────────────────────
export const BlogCardSkeleton = () => (
    <div className="flex flex-col gap-4 border border-stone-200 rounded-lg overflow-hidden bg-white shadow-sm">
        <div className="relative h-56 w-full overflow-hidden bg-stone-300/80">
            <Shimmer />
        </div>
        <div className="p-6 space-y-3">
            <div className="relative h-3 w-1/4 overflow-hidden bg-stone-200/80 rounded">
                <Shimmer />
            </div>
            <div className="relative h-6 w-3/4 overflow-hidden bg-stone-300/80 rounded">
                <Shimmer />
            </div>
            <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="relative h-3 w-full overflow-hidden bg-stone-200/80 rounded">
                        <Shimmer />
                    </div>
                ))}
            </div>
            <div className="relative h-4 w-20 overflow-hidden bg-stone-200/80 rounded mt-2">
                <Shimmer />
            </div>
        </div>
    </div>
);

export const BlogGridSkeleton = () => (
    <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
                <BlogCardSkeleton key={i} />
            ))}
        </div>
    </div>
);

// ─── Page-level Hero Skeleton ─────────────────────────────────────────────────
export const ProductHeroSkeleton = () => (
    <section className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden bg-stone-200/60">
        <Shimmer />
        <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center text-center gap-4">
            <Skeleton className="h-12 w-2/3 md:w-1/2" />
            <Skeleton className="h-6 w-1/2 md:w-1/3" />
            <Skeleton className="h-14 w-48 mt-4" />
        </div>
    </section>
);
