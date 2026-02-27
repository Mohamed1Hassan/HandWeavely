'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, Edit, Package, ExternalLink } from 'lucide-react';
import { urlFor } from '@/sanity/lib/image';

interface Product {
    _id: string;
    title: string;
    price: number;
    stock: number;
    category: string;
    mainImage: any;
}

export default function ProductList({ products }: { products: Product[] }) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Helper to generate Studio Deep Link
    const getStudioEditLink = (id: string) => {
        // Adjust this URL based on your actual Studio base path and configuration
        // Typically structure is /desk/intent/edit/id=... or similar
        // For default Sanity structure:
        return `/studio/structure/product;${id}`;
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Header / Filter Toolbar */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search products by name or category..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="text-sm text-gray-500">
                    Total Products: <span className="font-bold text-primary">{filteredProducts.length}</span>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-[#F9F4EC] text-primary uppercase font-bold text-xs">
                        <tr>
                            <th className="px-6 py-4">Image</th>
                            <th className="px-6 py-4">Title</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Stock</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <tr key={product._id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden relative border border-gray-200">
                                            {product.mainImage ? (
                                                <Image
                                                    src={urlFor(product.mainImage).url()}
                                                    alt={product.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-300">
                                                    <Package className="w-5 h-5" />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{product.title}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-medium capitalize">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-serif font-bold text-primary">
                                        ${product.price}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`font-medium ${product.stock < 5 ? 'text-red-500' : 'text-green-600'}`}>
                                            {product.stock} units
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <a
                                            href={getStudioEditLink(product._id)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-primary hover:text-terracotta transition-colors font-medium text-xs border border-primary/20 px-3 py-1.5 rounded-sm hover:bg-primary/5"
                                        >
                                            <Edit className="w-3.5 h-3.5" /> Edit
                                        </a>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                                    No products found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
