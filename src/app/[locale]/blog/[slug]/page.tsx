import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import imageUrlBuilder from '@sanity/image-url';
import { PortableText } from '@portabletext/react';
import Image from 'next/image';

const builder = imageUrlBuilder(client);
function urlFor(source: any) {
    return builder.image(source);
}

type Props = {
    params: {
        slug: string;
    };
};

// Fetch full post
async function getPost(slug: string) {
    const query = `*[_type == "post" && slug.current == $slug][0]`;
    const post = await client.fetch(query, { slug });
    return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = await getPost(params.slug);
    if (!post) return { title: 'Post Not Found' };
    return { title: `${post.title} | HandWeavely Blog` };
}

// Pre-generate dynamic routes based on Sanity posts
export async function generateStaticParams() {
    const slugs = await client.fetch(`*[_type == "post"][].slug.current`);
    return slugs.map((slug: string) => ({
        slug,
    }));
}

export default async function BlogPostPage({ params }: Props) {
    const post = await getPost(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] pb-20">
            {/* Hero Section */}
            <div className="relative bg-[#2B2B2B] text-white py-24 px-6 text-center">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative max-w-4xl mx-auto">
                    <div className="inline-block bg-[#C28562] px-3 py-1 text-xs font-bold uppercase tracking-wider mb-6 rounded-sm">
                        {post.category}
                    </div>
                    <h1 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
                        {post.title}
                    </h1>
                    <div className="flex items-center justify-center text-sm text-gray-300 space-x-6">
                        <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            {post.author}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-3xl mx-auto px-6 -mt-10 relative z-10">
                <article className="bg-white p-8 md:p-12 shadow-sm border border-[#E5E0D8]">

                    {post.mainImage && (
                        <div className="w-full relative h-[400px] mb-10 overflow-hidden">
                            <Image
                                src={urlFor(post.mainImage).width(800).height(500).url()}
                                alt={post.mainImage.alt || post.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}

                    <div
                        className="prose prose-stone prose-lg max-w-none 
                        prose-headings:font-serif prose-headings:text-[#2B2B2B] 
                        prose-p:text-gray-600 prose-p:leading-loose
                        prose-a:text-[#C28562] prose-a:no-underline hover:prose-a:underline"
                    >
                        <PortableText value={post.content} />
                    </div>
                </article>

                <div className="mt-12 text-center">
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-sm font-bold text-[#2B2B2B] uppercase tracking-widest hover:text-[#C28562] transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Journal
                    </Link>
                </div>
            </div>
        </div>
    );
}
