const createNextIntlPlugin = require('next-intl/plugin');
const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: false,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "cdn.sanity.io",
            },
        ],
    },
    async redirects() {
        return [
            {
                source: '/favorites',
                destination: '/profile/wishlist',
                permanent: true,
            },
        ];
    },
};

module.exports = withNextIntl(nextConfig);
