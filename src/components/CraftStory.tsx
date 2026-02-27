import Image from 'next/image';
import Link from 'next/link';

export default function CraftStory() {
    return (
        <section className="py-24 bg-[#ECE4D8] px-6 md:px-12 overflow-hidden">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Left Content */}
                    <div className="flex-1 space-y-8 animate-fade-in-up">
                        <h2 className="font-serif text-5xl md:text-6xl text-primary leading-tight">
                            The Art of <span className="text-[#C49A6C]">Handweaving</span>
                        </h2>

                        <div className="space-y-6 text-primary/80 text-lg leading-relaxed font-light max-w-xl">
                            <p>
                                Every HandWeavely rug begins its journey on traditional looms in the skilled hands of Egyptian artisans. Using techniques perfected over centuries, each piece is meticulously crafted with natural fibers and traditional dyes.
                            </p>
                            <p>
                                The process can take weeks or even months, depending on the complexity of the design. This dedication to craftsmanship ensures that every rug is not just a floor covering, but a work of art that will be treasured for generations.
                            </p>
                        </div>

                        <div className="pt-4">
                            <Link
                                href="/about"
                                className="inline-block bg-[#2B2B2B] text-[#F9F4EC] px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-primary/80 transition-colors shadow-md"
                            >
                                Learn Our Story
                            </Link>
                        </div>
                    </div>

                    {/* Right Grid */}
                    <div className="flex-1 w-full">
                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                            {/* Image 1 - Top Left (Large landscape?) or just grid */}
                            {/* Based on design: TL: Hands/Loom, TR: Texture, BL: Wool, BR: Portrait */}

                            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <Image src="/assets/craft_3.jpg" alt="Weaving on loom" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>

                            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <Image src="/assets/craft_4.jpg" alt="Texture detail" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>

                            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <Image src="/assets/craft_1.jpg" alt="Natural wool" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>

                            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <Image src="/assets/craft_2.jpg" alt="Artisan portrait" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover hover:scale-105 transition-transform duration-700" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
