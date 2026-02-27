import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import createMiddleware from 'next-intl/middleware';

const intlMiddleware = createMiddleware({
    locales: ['en'],
    defaultLocale: 'en',
    localePrefix: 'never'
});

const isProtectedRoute = createRouteMatcher([
    '/profile(.*)',
    '/admin(.*)',
    '/checkout(.*)',
    '/:locale/profile(.*)',
    '/:locale/admin(.*)',
    '/:locale/checkout(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
    const { userId } = await auth();

    // If it's a protected route and no user, Clerk handles redirect
    if (isProtectedRoute(req) && !userId) {
        const { redirectToSignIn } = await auth();
        return redirectToSignIn();
    }

    return intlMiddleware(req);
});

export const config = {
    matcher: ['/((?!api|_next|[^?]*\.(?:html?|css|js(?!on)|json|xml|txt|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)']
};
