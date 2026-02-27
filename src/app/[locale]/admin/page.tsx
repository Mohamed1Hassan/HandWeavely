import { client } from "@/sanity/lib/client";
import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { LayoutDashboard, Package } from "lucide-react";

export const revalidate = 0; // Always fresh data for admin

interface Order {
    _id: string;
    orderNumber: string;
    customerName: string;
    email: string;
    totalPrice: number;
    status: string;
    _createdAt: string;
    items: any[]; // Ideally strict type, but any for now to match AdminDashboard flexibility
}

async function getOrders(): Promise<Order[]> {
    const query = `*[_type == "order"] | order(_createdAt desc) {
      _id,
      orderNumber,
      customerName,
      email,
      totalPrice,
      status,
      _createdAt,
      items[]{
        quantity,
        price,
        product->{
          title,
          mainImage
        }
      }
    }`;
    const orders = await client.fetch(query);
    return orders;
}

import { checkAdminRole } from "@/lib/auth";

export default async function AdminPage() {
    await checkAdminRole();
    const orders = await getOrders();

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <AdminSidebar />

            {/* Main Content */}
            <main className="flex-1 p-8 ml-64 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-8">

                    {/* Stats Header */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase">Total Revenue</h3>
                            <p className="text-3xl font-serif text-primary mt-2">
                                ${orders.reduce((acc: number, curr: Order) => acc + (curr.totalPrice || 0), 0).toLocaleString()}
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase">Total Orders</h3>
                            <p className="text-3xl font-serif text-primary mt-2">{orders.length}</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                            <h3 className="text-sm font-medium text-gray-500 uppercase">Pending Orders</h3>
                            <p className="text-3xl font-serif text-terracotta mt-2">
                                {orders.filter((o: Order) => o.status === 'pending').length}
                            </p>
                        </div>
                    </div>

                    {/* Orders List */}
                    <div>
                        <h2 className="text-xl font-bold text-primary mb-4">Recent Orders</h2>
                        <AdminDashboard orders={orders} />
                    </div>
                </div>
            </main>
        </div>
    );
}
