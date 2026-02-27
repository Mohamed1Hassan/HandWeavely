import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const collections = [
    {
        id: 'vintage',
        title: 'Vintage Heritage',
        description: 'Timeless patterns inspired by ancient Egyptian motifs, featuring rich earth tones and intricate geometric designs.',
        image: '/assets/collection_vintage.jpg',
        link: '/collections?style=vintage'
    },
    {
        id: 'luxury',
        title: 'Luxury Editions',
        description: 'Premium handwoven pieces using the finest materials, perfect for discerning collectors and luxury interiors.',
        image: '/assets/collection_luxury.jpg',
        link: '/collections?style=luxury'
    },
    {
        id: 'contemporary',
        title: 'Contemporary Craft',
        description: 'Modern interpretations of traditional weaving, blending contemporary aesthetics with time-honored techniques.',
        image: '/assets/collection_contemporary.jpg',
        link: '/collections?style=contemporary'
    }
];

export default function FeaturedCollections() {
    return (
        <section className="py-24 bg-[#F9F4EC] px-6 md:px-12">
            <div className="container mx-auto">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
                    <h2 className="font-serif text-4xl md:text-5xl text-primary">Curated Collections</h2>
                    <p className="text-primary/70 text-lg leading-relaxed font-light">
                        Each rug is meticulously handwoven using traditional techniques passed down through generations of Egyptian artisans.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {collections.map((collection) => (
                        <div key={collection.id} className="group flex flex-col">
                            {/* Image */}
                            <div className="relative aspect-[4/3] w-full overflow-hidden mb-8">
                                <Image
                                    src={collection.image}
                                    alt={collection.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>

                            {/* Content */}
                            <div className="space-y-4">
                                <h3 className="font-serif text-2xl text-primary font-medium">
                                    {collection.title}
                                </h3>
                                <p className="text-primary/60 leading-relaxed text-[15px]">
                                    {collection.description}
                                </p>
                                <Link
                                    href={collection.link}
                                    className="inline-flex items-center text-[#C49A6C] font-semibold text-sm hover:text-[#B0895E] transition-colors mt-2"
                                >
                                    Explore Collection <ArrowRight className="ml-2 w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
