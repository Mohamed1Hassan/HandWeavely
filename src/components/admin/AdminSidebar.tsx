import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { LayoutDashboard, Package, ShoppingBag } from "lucide-react";
import { useParams } from "next/navigation";

export default function AdminSidebar() {
    return (
        <aside className="w-64 bg-[#2B2B2B] text-white hidden md:flex flex-col h-screen fixed left-0 top-0">
            <div className="p-6">
                <h1 className="font-serif text-xl font-bold">HandWeavely Admin</h1>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                <Link href="/admin" className="flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-md text-white font-medium transition-colors">
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                </Link>
                <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-md text-white font-medium transition-colors">
                    <Package className="w-5 h-5" />
                    Products
                </Link>
                <Link href="/studio" target="_blank" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors mt-8 border-t border-white/10">
                    <ShoppingBag className="w-5 h-5" />
                    Open Studio
                </Link>
            </nav>
            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3 px-4 py-2">
                    <UserButton afterSignOutUrl="/" />
                    <span className="text-sm font-medium">Admin User</span>
                </div>
            </div>
        </aside>
    );
}
