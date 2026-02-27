import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CollectionsSkeleton } from "@/components/ui/Skeletons";

export default function CollectionsLoading() {
    return (
        <div className="min-h-screen flex flex-col bg-cream">
            <Header />
            <main className="flex-1">
                {/* Page hero bar */}
                <div className="relative h-40 w-full bg-stone-200/60 overflow-hidden">
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                </div>
                <CollectionsSkeleton />
            </main>
            <Footer />
        </div>
    );
}
