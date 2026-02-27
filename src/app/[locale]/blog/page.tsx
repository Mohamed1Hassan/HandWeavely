'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, User } from 'lucide-react';
import { BlogGridSkeleton } from '@/components/ui/Skeletons';
import imageUrlBuilder from '@sanity/image-url';
import { client } from '@/sanity/lib/client';
import Image from 'next/image';

const builder = imageUrlBuilder(client);
function urlFor(source: any) {
    return builder.image(source);
}

// Defining a type that matches what the schema yields
interface SanityPost {
    _id: string;
    title: string;
    slug: { current: string };
    author: string;
    category: string;
    publishedAt: string;
    excerpt: string;
    mainImage: any;
}

function BlogGrid() {
    const [posts, setPosts] = useState<SanityPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchPosts() {
            try {
                // Fetching all published posts
                const query = `*[_type == "post"] | order(publishedAt desc)`;
                const fetchedPosts = await client.fetch(query);
                setPosts(fetchedPosts);
            } catch (err) {
                console.error("Failed to fetch blog posts:", err);
            } finally {
                setIsLoading(false);
            }
        }
        fetchPosts();
    }, []);

    if (isLoading) return <BlogGridSkeleton />;

    if (posts.length === 0) {
        return (
            <div className="col-span-full py-20 text-center text-gray-500">
                No posts found. Check back later!
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
                <article key={post._id} className="group bg-white border border-[#E5E0D8] rounded-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                    <Link href={`/blog/${post.slug.current}`} className="relative h-64 bg-gray-200 overflow-hidden block">
                        {post.mainImage ? (
                            <Image
                                src={urlFor(post.mainImage).width(600).height(400).url()}
                                alt={post.mainImage.alt || post.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        ) : (
                            <div className="absolute inset-0 bg-[#E5E0D8] flex items-center justify-center text-gray-400">
                                [No Image]
                            </div>
                        )}
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C28562] z-10">
                            {post.category}
                        </div>
                    </Link>

                    <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center text-xs text-gray-500 mb-3 space-x-4">
                            <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </div>
                            <div className="flex items-center">
                                <User className="w-3 h-3 mr-1" />
                                {post.author}
                            </div>
                        </div>

                        <h2 className="text-xl font-serif text-[#2B2B2B] mb-3 group-hover:text-[#C28562] transition-colors">
                            <Link href={`/blog/${post.slug.current}`}>
                                {post.title}
                            </Link>
                        </h2>

                        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                            {post.excerpt}
                        </p>

                        <Link
                            href={`/blog/${post.slug.current}`}
                            className="inline-block text-xs font-bold text-[#2B2B2B] uppercase tracking-widest border-b border-[#2B2B2B] pb-1 hover:text-[#C28562] hover:border-[#C28562] transition-colors self-start"
                        >
                            Read Article
                        </Link>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-[#FDFBF7]">
            {/* Header */}
            <div className="relative bg-[#2B2B2B] text-white py-20 px-6">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-serif mb-4 tracking-wide">The Weaver's Journal</h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto font-light">
                        Stories of craftsmanship, heritage, and the beauty of handmade living.
                    </p>
                </div>
            </div>

            {/* Blog Grid */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <Suspense fallback={<BlogGridSkeleton />}>
                    <BlogGrid />
                </Suspense>
            </div>
        </div>
    );
}
