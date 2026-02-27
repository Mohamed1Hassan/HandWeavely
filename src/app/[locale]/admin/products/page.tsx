import { client } from "@/sanity/lib/client";
import ProductList from "@/components/admin/ProductList";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { checkAdminRole } from "@/lib/auth";

export const revalidate = 0;

interface Product {
    _id: string;
    title: string;
    price: number;
    stock: number;
    category: string;
    mainImage: any;
}

async function getProducts() {
    const query = `*[_type == "product"] | order(_createdAt desc) {
        _id,
        title,
        price,
        stock,
        category,
        mainImage
    }`;
    return client.fetch(query);
}

export default async function AdminProductsPage() {
    await checkAdminRole();
    const products = await getProducts();

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <AdminSidebar />
            <main className="flex-1 p-8 ml-64 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-8">
                    <div className="flex justify-between items-end">
                        <div>
                            <h1 className="text-3xl font-serif font-bold text-primary">Products</h1>
                            <p className="text-gray-500 mt-2">Manage your inventory, prices, and stock levels.</p>
                        </div>
                        <a
                            href="/studio/structure/intent/create/template=product;type=product/"
                            target="_blank"
                            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-terracotta transition-colors text-sm font-medium flex items-center gap-2"
                        >
                            + Add New Product
                        </a>
                    </div>
                    <ProductList products={products} />
                </div>
            </main>
        </div>
    );
}
