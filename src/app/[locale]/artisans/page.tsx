import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Image from "next/image";

export default function ArtisansPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Header />

            {/* Simple Hero */}
            <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center bg-[#F9F4EC]">
                <div className="text-center z-10 px-4">
                    <h1 className="font-serif text-5xl md:text-6xl text-primary mb-6">Our Artisans</h1>
                    <p className="text-lg md:text-xl text-primary/70 max-w-2xl mx-auto font-light">
                        The master weavers behind every knot, preserving centuries of Egyptian heritage.
                    </p>
                </div>
            </section>

            <section className="py-20 px-6 container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[500px] bg-gray-100 rounded-lg overflow-hidden">
                        {/* Placeholder or reuse existing image until we have specific artisan shots */}
                        <Image
                            src="/assets/artisans/artisan_1.jpg"
                            alt="Master Weaver"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="font-serif text-3xl text-primary mb-6">Custodians of Craft</h2>
                        <div className="space-y-4 text-primary/80 leading-relaxed">
                            <p>
                                In the heart of rural Egypt, weaving is not just a job—it's a rhythm of life passed down through generations. Our artisans possess knowledge that cannot be written down, only taught through the movement of hands.
                            </p>
                            <p>
                                Each rug tells the story of the weaver who made it. From the selection of the wool to the final wash, their dedication ensures that every piece is not just a floor covering, but a work of art with a soul.
                            </p>
                            <p>
                                We are committed to fair wages and sustainable working conditions, ensuring that this ancient art form continues to thrive in the modern world.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
