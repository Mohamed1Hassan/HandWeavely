"use client";

import { SearchFilters } from "@/lib/sanityQueries";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface FilterSidebarProps {
    filters: SearchFilters;
    onFilterChange: (newFilters: SearchFilters) => void;
    className?: string;
}

const CATEGORIES = ['Vintage', 'Modern', 'Luxury', 'Traditional', 'Kilim'];
const MATERIALS = ['Wool', 'Silk', 'Cotton', 'Synthetic'];

export function FilterSidebar({ filters, onFilterChange, className }: FilterSidebarProps) {
    const handleCategoryChange = (category: string) => {
        const currentCategories = filters.categories || [];
        const newCategories = currentCategories.includes(category)
            ? currentCategories.filter(c => c !== category)
            : [...currentCategories, category];
        onFilterChange({ ...filters, categories: newCategories });
    };

    const handleMaterialChange = (material: string) => {
        const currentMaterials = filters.materials || [];
        const newMaterials = currentMaterials.includes(material)
            ? currentMaterials.filter(m => m !== material)
            : [...currentMaterials, material];
        onFilterChange({ ...filters, materials: newMaterials });
    };

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'min' | 'max') => {
        const value = e.target.value === '' ? undefined : Number(e.target.value);
        onFilterChange({
            ...filters,
            [type === 'min' ? 'minPrice' : 'maxPrice']: value
        });
    };

    return (
        <aside className={cn("w-full md:w-64 space-y-8", className)}>
            <div>
                <h3 className="text-sm font-bold tracking-widest text-[#2B2B2B] uppercase mb-4 transition-all duration-300">
                    Categories
                </h3>
                <div className="space-y-2">
                    {CATEGORIES.map(category => (
                        <label key={category} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={filters.categories?.includes(category)}
                                onChange={() => handleCategoryChange(category)}
                                className="w-4 h-4 border-[#EAEAEA] text-[#C28562] focus:ring-[#C28562] rounded-sm"
                            />
                            <span className="text-sm text-gray-600 group-hover:text-[#C28562] transition-colors">
                                {category}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-bold tracking-widest text-[#2B2B2B] uppercase mb-4">
                    Materials
                </h3>
                <div className="space-y-2">
                    {MATERIALS.map(material => (
                        <label key={material} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={filters.materials?.includes(material)}
                                onChange={() => handleMaterialChange(material)}
                                className="w-4 h-4 border-[#EAEAEA] text-[#C28562] focus:ring-[#C28562] rounded-sm"
                            />
                            <span className="text-sm text-gray-600 group-hover:text-[#C28562] transition-colors">
                                {material}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-bold tracking-widest text-[#2B2B2B] uppercase mb-4">
                    Price Range
                </h3>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                        <input
                            type="number"
                            placeholder="Min"
                            value={filters.minPrice || ''}
                            onChange={(e) => handlePriceChange(e, 'min')}
                            className="w-full pl-6 pr-3 py-2 text-sm border border-[#EAEAEA] focus:outline-none focus:border-[#C28562] rounded-sm"
                        />
                    </div>
                    <span className="text-gray-400 text-xs">—</span>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                        <input
                            type="number"
                            placeholder="Max"
                            value={filters.maxPrice || ''}
                            onChange={(e) => handlePriceChange(e, 'max')}
                            className="w-full pl-6 pr-3 py-2 text-sm border border-[#EAEAEA] focus:outline-none focus:border-[#C28562] rounded-sm"
                        />
                    </div>
                </div>
            </div>

            {(filters.categories?.length || 0) > 0 || (filters.materials?.length || 0) > 0 || filters.minPrice !== undefined || filters.maxPrice !== undefined ? (
                <button
                    onClick={() => onFilterChange({})}
                    className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#C28562] hover:text-[#A66F4F] transition-colors uppercase"
                >
                    <X size={14} />
                    Clear All Filters
                </button>
            ) : null}
        </aside>
    );
}
