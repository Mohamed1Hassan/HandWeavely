import { MetadataRoute } from 'next';
import { getProducts } from '@/lib/sanityQueries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const products = await getProducts(1, 1000);
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://handweavely.com';

    const productUrls = products.map((product) => ({
        url: `${baseUrl}/product/${product.slug || product.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/collections`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.8,
        },
        ...productUrls,
    ];
}
