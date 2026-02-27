import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartSkeleton } from "@/components/ui/Skeletons";

export default function CartLoading() {
    return (
        <div className="min-h-screen flex flex-col bg-cream">
            <Header />
            <main className="flex-1">
                <CartSkeleton />
            </main>
            <Footer />
        </div>
    );
}
