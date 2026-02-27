import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Heritage() {
    return (
        <main className="min-h-screen bg-cream">
            <Header />

            {/* Hero Section */}
            <div className="relative h-[85vh] w-full flex items-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/assets/heritage_hero.jpg"
                        alt="HandWeavely Heritage"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                    />
                    {/* Dark overlay for text readability if needed, matching design mood */}
                    <div className="absolute inset-0 bg-black/30" />
                </div>

                <div className="relative z-10 container mx-auto px-4 md:px-12">
                    <div className="max-w-3xl text-white">
                        <h1 className="font-serif text-6xl md:text-8xl mb-6">Our Heritage</h1>
                        <p className="text-xl md:text-2xl font-light tracking-wide opacity-90">
                            Preserving the timeless art of handwoven craft
                        </p>
                    </div>
                </div>
            </div>

            {/* A Legacy Woven Through Time */}
            <section className="py-24 px-4 md:px-12 bg-[#FAF7F0]">
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] leading-tight">
                            A Legacy Woven Through Time
                        </h2>

                        <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
                            <p>
                                For over three centuries, the ancient art of handweaving has been
                                passed down through generations of skilled artisans. Each rug tells
                                a story, carrying within its fibers the cultural heritage and traditional
                                techniques that have remained unchanged for hundreds of years.
                            </p>
                            <p>
                                Our journey began in the mountain villages where master weavers
                                first learned their craft from their ancestors. Today, we honor this
                                legacy by supporting these communities and preserving their
                                invaluable knowledge for future generations.
                            </p>
                            <p>
                                Every piece in our collection represents not just exceptional
                                craftsmanship, but a living connection to the past—a tangible piece
                                of cultural history that brings warmth and meaning to modern homes.
                            </p>
                        </div>
                    </div>

                    <div className="relative h-[500px] w-full rounded-lg overflow-hidden shadow-xl">
                        <Image
                            src="/assets/heritage_weaving.jpg"
                            alt="Artisan Weaving"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* The Art of Creation */}
            <section className="bg-[#FFFBF5] py-24 px-4 md:px-12">
                <div className="container mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] mb-6">
                            The Art of Creation
                        </h2>
                        <p className="text-lg text-gray-600 font-light">
                            Each handwoven rug undergoes a meticulous process that honors centuries-old traditions
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Step 1 */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-[4/3] mb-8 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
                                <Image
                                    src="/assets/craft_1.jpg"
                                    alt="Wool Selection"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-serif text-xl mb-4 shadow-lg">
                                1
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-3">Wool Selection</h3>
                            <p className="text-gray-600 font-light leading-relaxed text-sm px-4">
                                Premium natural fibers are carefully chosen for their quality and texture
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-[4/3] mb-8 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
                                <Image
                                    src="/assets/craft_2.jpg"
                                    alt="Natural Dyeing"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-serif text-xl mb-4 shadow-lg">
                                2
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-3">Natural Dyeing</h3>
                            <p className="text-gray-600 font-light leading-relaxed text-sm px-4">
                                Traditional plant-based dyes create rich, lasting colors
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-[4/3] mb-8 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
                                <Image
                                    src="/assets/craft_3.jpg"
                                    alt="Loom Weaving"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-serif text-xl mb-4 shadow-lg">
                                3
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-3">Loom Weaving</h3>
                            <p className="text-gray-600 font-light leading-relaxed text-sm px-4">
                                Master artisans weave intricate patterns using traditional looms
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-[4/3] mb-8 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300">
                                <Image
                                    src="/assets/craft_4.jpg"
                                    alt="Finishing"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-serif text-xl mb-4 shadow-lg">
                                4
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-3">Finishing</h3>
                            <p className="text-gray-600 font-light leading-relaxed text-sm px-4">
                                Each piece is carefully finished and inspected for perfection
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Master Artisans */}
            <section className="py-24 px-4 md:px-12 bg-[#F9F7F2]">
                <div className="container mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] mb-6">
                            Master Artisans
                        </h2>
                        <p className="text-lg text-gray-600 font-light">
                            Meet the skilled craftspeople who bring our heritage to life
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Artisan 1: Fatima Al-Zahra */}
                        <div className="flex flex-col items-center text-center bg-[#F4F1EA] p-8 rounded-xl hover:shadow-lg transition-shadow duration-300">
                            <div className="relative w-40 h-40 mb-6 rounded-full overflow-hidden border-4 border-white shadow-md">
                                <Image
                                    src="/assets/artisan_fatima.jpg"
                                    alt="Fatima Al-Zahra"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-2">Fatima Al-Zahra</h3>
                            <span className="text-[#A65D57] font-medium tracking-wide text-sm uppercase mb-4">Kashmir Valley</span>
                            <p className="text-gray-600 font-light leading-relaxed text-sm">
                                Third-generation weaver specializing in intricate Persian knot techniques.
                                Her family has preserved traditional patterns for over 80 years.
                            </p>
                        </div>

                        {/* Artisan 2: Ahmad Hassan */}
                        <div className="flex flex-col items-center text-center bg-[#F4F1EA] p-8 rounded-xl hover:shadow-lg transition-shadow duration-300">
                            <div className="relative w-40 h-40 mb-6 rounded-full overflow-hidden border-4 border-white shadow-md">
                                <Image
                                    src="/assets/artisan_ahmad.jpg"
                                    alt="Ahmad Hassan"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-2">Ahmad Hassan</h3>
                            <span className="text-[#A65D57] font-medium tracking-wide text-sm uppercase mb-4">Rajasthan</span>
                            <p className="text-gray-600 font-light leading-relaxed text-sm">
                                Master of geometric patterns and natural dyeing techniques.
                                His workshop has trained over 50 young artisans in traditional methods.
                            </p>
                        </div>

                        {/* Artisan 3: Priya Sharma */}
                        <div className="flex flex-col items-center text-center bg-[#F4F1EA] p-8 rounded-xl hover:shadow-lg transition-shadow duration-300">
                            <div className="relative w-40 h-40 mb-6 rounded-full overflow-hidden border-4 border-white shadow-md">
                                <Image
                                    src="/assets/artisan_priya.jpg"
                                    alt="Priya Sharma"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-2">Priya Sharma</h3>
                            <span className="text-[#A65D57] font-medium tracking-wide text-sm uppercase mb-4">Gujarat</span>
                            <p className="text-gray-600 font-light leading-relaxed text-sm">
                                Young master carrying forward ancestral weaving traditions while
                                innovating sustainable practices for the modern world.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Natural Materials */}
            <section className="py-24 px-4 md:px-12 container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative h-[500px] w-full rounded-lg overflow-hidden shadow-xl order-last lg:order-first">
                        <Image
                            src="/assets/heritage_texture.jpg"
                            alt="Natural Wool Texture"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    <div className="space-y-8">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] leading-tight">
                            Natural Materials
                        </h2>

                        <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
                            <p>
                                Our commitment to authenticity begins with the finest natural
                                materials. We source premium wool from highland sheep, known for
                                their exceptionally soft and durable fleece.
                            </p>
                            <p>
                                Traditional plant-based dyes create the rich, earthy tones that define
                                our collection. Madder root for deep reds, indigo for blues, and
                                turmeric for golden yellows—each color tells its own story.
                            </p>
                            <p>
                                The texture of a handwoven rug is unmistakable. Each knot is tied
                                by hand, creating subtle variations that give life and character to
                                every piece.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Timeline */}
            <section className="py-24 px-4 md:px-12 bg-[#FFFBF5]">
                <div className="container mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] mb-6">
                            Our Timeline
                        </h2>
                        <p className="text-lg text-gray-600 font-light">
                            Milestones in preserving handweaving heritage
                        </p>
                    </div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Vertical Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-[#D4C5B5] hidden md:block" />

                        <div className="space-y-12 md:space-y-0">
                            {/* Item 1: 1700s (Left) */}
                            <div className="relative flex items-center justify-between md:justify-normal w-full group">
                                <div className="order-1 md:w-1/2 md:pr-12 md:text-right">
                                    <h3 className="font-serif text-2xl text-[#3A2D28] mb-2 font-bold">1700s</h3>
                                    <p className="text-gray-600 font-light text-sm md:text-base">
                                        Traditional weaving techniques established in mountain villages
                                    </p>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#A65D57] rounded-full border-4 border-[#FFFBF5] z-10 hidden md:block shadow-sm" />
                                <div className="order-2 md:w-1/2 md:pl-12 hidden md:block" />
                            </div>

                            {/* Item 2: 1920s (Right) */}
                            <div className="relative flex items-center justify-between md:justify-normal w-full group">
                                <div className="order-1 md:w-1/2 md:pr-12 hidden md:block" />
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#A65D57] rounded-full border-4 border-[#FFFBF5] z-10 hidden md:block shadow-sm" />
                                <div className="order-2 md:w-1/2 md:pl-12 md:text-left">
                                    <h3 className="font-serif text-2xl text-[#3A2D28] mb-2 font-bold">1920s</h3>
                                    <p className="text-gray-600 font-light text-sm md:text-base">
                                        First artisan cooperatives formed to preserve traditional methods
                                    </p>
                                </div>
                            </div>

                            {/* Item 3: 1985 (Left) */}
                            <div className="relative flex items-center justify-between md:justify-normal w-full group">
                                <div className="order-1 md:w-1/2 md:pr-12 md:text-right">
                                    <h3 className="font-serif text-2xl text-[#3A2D28] mb-2 font-bold">1985</h3>
                                    <p className="text-gray-600 font-light text-sm md:text-base">
                                        HandWeavely founded to support artisan communities
                                    </p>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#A65D57] rounded-full border-4 border-[#FFFBF5] z-10 hidden md:block shadow-sm" />
                                <div className="order-2 md:w-1/2 md:pl-12 hidden md:block" />
                            </div>

                            {/* Item 4: Today (Right) */}
                            <div className="relative flex items-center justify-between md:justify-normal w-full group">
                                <div className="order-1 md:w-1/2 md:pr-12 hidden md:block" />
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#A65D57] rounded-full border-4 border-[#FFFBF5] z-10 hidden md:block shadow-sm" />
                                <div className="order-2 md:w-1/2 md:pl-12 md:text-left">
                                    <h3 className="font-serif text-2xl text-[#3A2D28] mb-2 font-bold">Today</h3>
                                    <p className="text-gray-600 font-light text-sm md:text-base">
                                        Continuing the legacy with over 200 master artisans worldwide
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Experience Timeless Craftsmanship */}
            <section className="bg-[#A65D57] py-24 px-4 md:px-12 text-center">
                <div className="container mx-auto max-w-4xl">
                    <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
                        Experience Timeless Craftsmanship
                    </h2>
                    <p className="text-lg text-white/90 font-light mb-10 max-w-2xl mx-auto">
                        Discover our collection of handwoven rugs, each piece a testament to centuries of artisan tradition
                    </p>
                    <a
                        href="/collections"
                        className="inline-block bg-[#FFFBF5] text-[#A65D57] font-medium py-4 px-10 rounded-md hover:bg-white transition-colors shadow-lg"
                    >
                        Explore Collections
                    </a>
                </div>
            </section>

            <Footer />
        </main>
    );
}
