export default function Newsletter() {
    return (
        <section className="bg-[#A25E58] py-24 px-6 text-center">
            <div className="container mx-auto max-w-4xl">
                <h2 className="font-serif text-4xl md:text-5xl text-[#F9F4EC] mb-6 tracking-wide">
                    Stay Connected to Craftsmanship
                </h2>
                <p className="text-[#F9F4EC]/70 text-lg font-light mb-12 max-w-2xl mx-auto">
                    Be the first to discover new collections, artisan stories, and exclusive pieces.
                </p>

                <form className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
                    <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                    <input
                        id="newsletter-email"
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 bg-[#F9F4EC] text-[#1A1A1A] px-6 py-4 outline-none placeholder:text-[#1A1A1A]/50 font-light"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-[#C49A6C] hover:bg-[#B0895E] text-white px-10 py-4 font-bold uppercase tracking-[0.1em] transition-colors"
                    >
                        Subscribe
                    </button>
                </form>
            </div>
        </section>
    );
}
