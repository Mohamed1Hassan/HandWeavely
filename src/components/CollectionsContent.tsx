"use client";

import React, { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { X, ChevronDown, ChevronUp, SlidersHorizontal } from "lucide-react";
import { useProductFilters } from "@/hooks/useProductFilters";
import { Product } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

const PRICE_PRESETS = [
    { label: "Any price", min: 0, max: 10000 },
    { label: "Under $500", min: 0, max: 500 },
    { label: "$500 – $1,500", min: 500, max: 1500 },
    { label: "$1,500 – $3,000", min: 1500, max: 3000 },
    { label: "$3,000+", min: 3000, max: 10000 },
];

const CATEGORIES = ["All", "Vintage", "Modern", "Luxury", "Traditional"];
const MATERIALS = ["All", "Wool", "Cotton", "Silk", "Jute"];

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
    const [open, setOpen] = useState(true);
    return (
        <div className="border-b border-[#E8E0D4] pb-6">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center justify-between w-full mb-4 text-left"
            >
                <span className="text-[11px] font-bold text-primary/40 uppercase tracking-[0.2em]">{title}</span>
                {open ? <ChevronUp className="w-3.5 h-3.5 text-primary/30" /> : <ChevronDown className="w-3.5 h-3.5 text-primary/30" />}
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function CollectionsContent({ products: initialProducts }: { products: Product[] }) {
    const { products, filters, setFilter, count } = useProductFilters(initialProducts);
    const [mobileOpen, setMobileOpen] = useState(false);

    const hasActiveFilters =
        filters.category !== "All" ||
        filters.material !== "All" ||
        filters.minPrice > 0 ||
        filters.maxPrice < 10000;

    const clearAll = () => {
        setFilter("category", "All");
        setFilter("material", "All");
        setFilter("dimensions", "All");
        setFilter("minPrice", 0);
        setFilter("maxPrice", 10000);
    };

    const activePricePreset = PRICE_PRESETS.find(
        (p) => p.min === filters.minPrice && p.max === filters.maxPrice
    );
    const setPricePreset = (preset: typeof PRICE_PRESETS[0]) => {
        setFilter("minPrice", preset.min);
        setFilter("maxPrice", preset.max);
    };

    const FilterPanel = () => (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-primary">Refine</h2>
                <AnimatePresence>
                    {hasActiveFilters && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            onClick={clearAll}
                            className="text-[11px] text-terracotta tracking-wide uppercase font-bold flex items-center gap-1 hover:opacity-70 transition-opacity"
                        >
                            <X className="w-3 h-3" /> Clear
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            {/* Style */}
            <FilterSection title="Style">
                <div className="space-y-2">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c}
                            onClick={() => setFilter("category", c)}
                            className={`block w-full text-left text-sm transition-colors py-0.5 ${filters.category === c
                                    ? "text-primary font-semibold"
                                    : "text-primary/50 hover:text-primary"
                                }`}
                        >
                            <span className={`inline-block w-3 h-3 rounded-full border mr-2.5 align-middle transition-all ${filters.category === c
                                    ? "bg-primary border-primary"
                                    : "border-primary/30"
                                }`} />
                            {c === "All" ? "All Styles" : c}
                        </button>
                    ))}
                </div>
            </FilterSection>

            {/* Material */}
            <FilterSection title="Material">
                <div className="space-y-2">
                    {MATERIALS.map((m) => (
                        <button
                            key={m}
                            onClick={() => setFilter("material", m)}
                            className={`block w-full text-left text-sm transition-colors py-0.5 ${filters.material === m
                                    ? "text-primary font-semibold"
                                    : "text-primary/50 hover:text-primary"
                                }`}
                        >
                            <span className={`inline-block w-3 h-3 rounded-full border mr-2.5 align-middle transition-all ${filters.material === m
                                    ? "bg-terracotta border-terracotta"
                                    : "border-primary/30"
                                }`} />
                            {m === "All" ? "Any Material" : m}
                        </button>
                    ))}
                </div>
            </FilterSection>

            {/* Price */}
            <FilterSection title="Price">
                <div className="space-y-2">
                    {PRICE_PRESETS.map((preset) => (
                        <button
                            key={preset.label}
                            onClick={() => setPricePreset(preset)}
                            className={`block w-full text-left text-sm transition-colors py-0.5 ${activePricePreset?.label === preset.label
                                    ? "text-primary font-semibold"
                                    : "text-primary/50 hover:text-primary"
                                }`}
                        >
                            <span className={`inline-block w-3 h-3 rounded-full border mr-2.5 align-middle transition-all ${activePricePreset?.label === preset.label
                                    ? "bg-[#C49A6C] border-[#C49A6C]"
                                    : "border-primary/30"
                                }`} />
                            {preset.label}
                        </button>
                    ))}
                </div>
            </FilterSection>

            {/* Sort */}
            <FilterSection title="Sort by">
                <div className="space-y-2">
                    {["Newest", "Price: Low to High", "Price: High to Low"].map((s) => (
                        <button
                            key={s}
                            onClick={() => setFilter("sort", s)}
                            className={`block w-full text-left text-sm transition-colors py-0.5 ${filters.sort === s
                                    ? "text-primary font-semibold"
                                    : "text-primary/50 hover:text-primary"
                                }`}
                        >
                            <span className={`inline-block w-3 h-3 rounded-full border mr-2.5 align-middle transition-all ${filters.sort === s
                                    ? "bg-primary border-primary"
                                    : "border-primary/30"
                                }`} />
                            {s}
                        </button>
                    ))}
                </div>
            </FilterSection>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-[#FDFBF7]">

            {/* ── Sidebar (Desktop) ─────────────────────────────── */}
            <aside className="hidden lg:block w-64 xl:w-72 shrink-0 border-r border-[#E8E0D4]">
                <div className="sticky top-20 h-[calc(100vh-80px)] overflow-y-auto px-8 py-10 scrollbar-thin scrollbar-thumb-[#E0D9CE] scrollbar-track-transparent">
                    <FilterPanel />
                </div>
            </aside>

            {/* ── Main Content ──────────────────────────────────── */}
            <div className="flex-1 min-w-0">

                {/* Top bar — count + mobile filter btn */}
                <div className="sticky top-20 z-30 bg-[#FDFBF7]/95 backdrop-blur-sm border-b border-[#E8E0D4] px-6 md:px-10 py-4 flex items-center justify-between">
                    <motion.p
                        key={count}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-primary/40 font-light tracking-wide"
                    >
                        <span className="font-semibold text-primary">{count}</span> {count === 1 ? "rug" : "rugs"}
                    </motion.p>

                    {/* Mobile filter button */}
                    <button
                        onClick={() => setMobileOpen(true)}
                        className="lg:hidden flex items-center gap-2 px-4 py-2 border border-primary/20 rounded-full text-xs font-medium text-primary hover:border-primary/40 transition-colors"
                    >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        Filters
                        {hasActiveFilters && <span className="w-1.5 h-1.5 bg-terracotta rounded-full" />}
                    </button>
                </div>

                {/* Product Grid */}
                <div className="px-6 md:px-10 py-10">
                    {products.length > 0 ? (
                        <>
                            {/* First row special: featured large card + 2 smaller */}
                            {products.length >= 3 && (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3">
                                    {/* Featured card spans 2 rows visually */}
                                    <div className="col-span-1 md:col-span-1 row-span-2">
                                        <ProductCard product={products[0]} featured={true} index={0} />
                                    </div>
                                    <ProductCard product={products[1]} index={1} />
                                    {products.length >= 3 && <ProductCard product={products[2]} index={2} />}
                                </div>
                            )}

                            {/* Rest of the grid — uniform */}
                            {products.length > 3 && (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                                    {products.slice(3).map((p, i) => (
                                        <ProductCard key={p.id} product={p} index={i + 3} />
                                    ))}
                                </div>
                            )}

                            {/* Edge case: fewer than 3 products */}
                            {products.length < 3 && (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {products.map((p, i) => (
                                        <ProductCard key={p.id} product={p} index={i} />
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        /* Empty State */
                        <div className="flex flex-col items-center justify-center py-40 text-center">
                            <div className="text-[120px] leading-none select-none mb-6 opacity-10">∅</div>
                            <h3 className="font-serif text-3xl text-primary mb-4">No rugs found</h3>
                            <p className="text-primary/40 text-sm max-w-xs mb-10 leading-relaxed">
                                Try adjusting your filters — we have over 200 unique handwoven pieces waiting for you.
                            </p>
                            <button
                                onClick={clearAll}
                                className="px-10 py-3.5 bg-primary text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-primary/90 transition-colors"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* ── Mobile Filter Drawer ──────────────────────────── */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 320 }}
                            className="fixed left-0 top-0 h-full w-80 max-w-[90vw] bg-[#FDFBF7] z-50 overflow-y-auto shadow-2xl lg:hidden"
                        >
                            <div className="p-8 pt-6">
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="mb-8 p-2 -ml-2 text-primary/40 hover:text-primary transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                                <FilterPanel />
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="mt-10 w-full py-4 bg-primary text-white text-xs font-bold uppercase tracking-[0.2em]"
                                >
                                    Show {count} Results
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
