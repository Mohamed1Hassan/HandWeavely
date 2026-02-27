import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ProductDetailSkeleton } from "@/components/ui/Skeletons";

export default function ProductLoading() {
    return (
        <div className="min-h-screen flex flex-col bg-cream">
            <Header />
            <main className="flex-1">
                <ProductDetailSkeleton />
            </main>
            <Footer />
        </div>
    );
}
