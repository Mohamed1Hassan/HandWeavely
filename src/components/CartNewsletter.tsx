"use client";

export default function CartNewsletter() {
    return (
        <div className="py-20 bg-[#5D3A3A] text-white">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <h2 className="text-3xl font-serif mb-4">Join Our Community</h2>
                <p className="text-white/80 mb-8 max-w-xl mx-auto font-light leading-relaxed">
                    Subscribe to receive exclusive offers, new arrivals, and expert insights into
                    the world of handwoven textiles
                </p>

                <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto mb-4">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="flex-grow px-5 py-3 rounded-md text-primary outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                        required
                    />
                    <button
                        type="submit"
                        className="px-8 py-3 bg-[#D4AF37] text-primary font-bold rounded-md hover:bg-[#c29f32] transition-colors whitespace-nowrap"
                    >
                        Subscribe Now
                    </button>
                </form>

                <p className="text-xs text-white/50">
                    We respect your privacy. Unsubscribe at any time.
                </p>
            </div>
        </div>
    );
}
