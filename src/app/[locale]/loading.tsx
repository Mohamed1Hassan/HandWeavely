export default function Loading() {
    return (
        <div className="min-h-screen flex flex-col bg-cream overflow-hidden">

            {/* ── Header skeleton ── */}
            <div className="h-20 w-full border-b border-stone-200 bg-cream flex items-center px-6 md:px-12">
                {/* Logo */}
                <div className="relative h-7 w-36 overflow-hidden bg-stone-300/80 rounded">
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                </div>
                {/* Nav links */}
                <div className="hidden md:flex gap-8 mx-auto">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="relative h-4 w-16 overflow-hidden bg-stone-200/80 rounded">
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                        </div>
                    ))}
                </div>
                {/* Icons */}
                <div className="flex gap-4 ml-auto">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="relative h-6 w-6 overflow-hidden bg-stone-300/80 rounded-full">
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Hero skeleton ── */}
            <div className="relative h-[80vh] w-full overflow-hidden bg-stone-300/50">
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                {/* Hero text overlay */}
                <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 gap-6">
                    <div className="relative h-16 w-80 overflow-hidden bg-stone-400/30 rounded">
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </div>
                    <div className="relative h-5 w-56 overflow-hidden bg-stone-400/20 rounded">
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </div>
                    <div className="relative h-12 w-44 overflow-hidden bg-stone-400/30 rounded-sm mt-2">
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    </div>
                </div>
            </div>

            {/* ── Featured Collections strip ── */}
            <div className="py-16 px-6 md:px-12 bg-[#F9F4EC]">
                <div className="container mx-auto">
                    <div className="flex justify-center mb-12">
                        <div className="relative h-10 w-52 overflow-hidden bg-stone-300/80 rounded">
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex flex-col gap-4">
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-300/80 rounded-sm">
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                </div>
                                <div className="relative h-6 w-2/3 overflow-hidden bg-stone-300/80 rounded">
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                </div>
                                <div className="space-y-2">
                                    <div className="relative h-3 w-full overflow-hidden bg-stone-200/80 rounded">
                                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                    </div>
                                    <div className="relative h-3 w-4/5 overflow-hidden bg-stone-200/80 rounded">
                                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Products row ── */}
            <div className="py-16 px-6 md:px-12">
                <div className="container mx-auto">
                    <div className="flex justify-center mb-12">
                        <div className="relative h-9 w-48 overflow-hidden bg-stone-300/80 rounded">
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex flex-col gap-3">
                                <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-300/80 rounded-sm">
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                </div>
                                <div className="relative h-4 w-4/5 overflow-hidden bg-stone-300/80 rounded">
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                </div>
                                <div className="relative h-4 w-1/3 overflow-hidden bg-stone-200/80 rounded">
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
