"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Search, ArrowRight } from "lucide-react";
import Link from "next/link";


import { searchProducts, SearchFilters } from "@/lib/sanityQueries";
import { Product } from "@/types";
import { useEffect, useState, useCallback } from "react";
import { FilterSidebar } from "@/components/FilterSidebar";
import { useRouter } from "next/navigation";

function SearchResults() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const query = searchParams.get("q") || "";

    // Initial filters from URL
    const [filters, setFilters] = useState<SearchFilters>({
        minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
        maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
        materials: searchParams.get("materials")?.split(",") || [],
        categories: searchParams.get("categories")?.split(",") || [],
    });

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);

    const updateUrl = useCallback((newFilters: SearchFilters) => {
        const params = new URLSearchParams(searchParams.toString());

        if (newFilters.minPrice) params.set("minPrice", newFilters.minPrice.toString());
        else params.delete("minPrice");

        if (newFilters.maxPrice) params.set("maxPrice", newFilters.maxPrice.toString());
        else params.delete("maxPrice");

        if (newFilters.materials?.length) params.set("materials", newFilters.materials.join(","));
        else params.delete("materials");

        if (newFilters.categories?.length) params.set("categories", newFilters.categories.join(","));
        else params.delete("categories");

        router.push(`/search?${params.toString()}`);
    }, [router, searchParams]);

    const handleFilterChange = (newFilters: SearchFilters) => {
        setFilters(newFilters);
        updateUrl(newFilters);
    };

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                if (query) {
                    const results = await searchProducts(query, filters);
                    setProducts(results);
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Failed to fetch search results:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [query, filters]);

    return (
        <div className="flex-1 container mx-auto px-4 py-8 md:py-16">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-serif text-[#2B2B2B] mb-4">
                    {query ? `Search results for "${query}"` : "Explore our Collection"}
                </h1>
                <p className="text-sm font-bold text-[#C28562] tracking-widest uppercase">
                    {query
                        ? `WE FOUND ${products.length} PIECES MATCHING YOUR SEARCH`
                        : "Enter a keyword to discover true handcrafted artistry."}
                </p>
                <div className="w-12 h-0.5 bg-[#C28562] mt-6 opacity-30"></div>
            </div>

            <div className="flex flex-col md:flex-row gap-12 md:gap-20">
                {/* Filters Sidebar */}
                <FilterSidebar
                    filters={filters}
                    onFilterChange={handleFilterChange}
                />

                {/* Products Grid */}
                <div className="flex-1">
                    {loading ? (
                        <div className="flex flex-col justify-center items-center py-20 gap-4">
                            <div className="w-8 h-8 border-2 border-[#EAEAEA] border-t-[#C28562] rounded-full animate-spin"></div>
                            <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Refining Results...</p>
                        </div>
                    ) : products.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 bg-[#F9F9F9] border border-[#EAEAEA]">
                            <Search className="w-10 h-10 text-gray-200 mb-4" />
                            <h2 className="text-lg font-serif text-[#2B2B2B] mb-2">No matches found</h2>
                            <p className="text-xs text-gray-500 max-w-xs text-center mb-8 uppercase tracking-widest leading-loose">
                                Your current filters didn't return any results. Try broadening your criteria.
                            </p>
                            <button
                                onClick={() => handleFilterChange({})}
                                className="px-8 py-3 bg-[#2B2B2B] text-white text-[10px] font-bold tracking-widest uppercase hover:bg-black transition-colors"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <main className="min-h-screen flex flex-col bg-white">
            <Header />
            <Suspense fallback={<div className="flex-1 flex items-center justify-center">Loading...</div>}>
                <SearchResults />
            </Suspense>
            <Footer />
        </main>
    );
}
