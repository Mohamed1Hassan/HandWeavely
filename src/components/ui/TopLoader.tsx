'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function TopLoader() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(false);
    }, [pathname, searchParams]);

    // We can't perfectly detect "start" of navigation in App Router without experimental hooks
    // But we can fake it by listening to link clicks? 
    // Actually, a better approach for "instant" feel without external libs in App Router
    // is hard. Standard way is relying on the browser's native loading or Next's loading.tsx.

    // However, if the user says "loading page itself doesn't appear fast", 
    // it implies the server is taking time to reply.

    // Let's try a safe "Link" wrapper or just rely on the fact that we can't easily 
    // do route start events in simple App Router setup without `useTransition` wrapping everything?
    //
    // Actually, simpler fallback: The provided solution of loading.tsx IS the correct Next.js way.
    // If it's slow, it might be dev mode compilation.

    // Let's try to add a purely CSS based animation for "indefinite" loading on the body 
    // when a mutation happens? No.

    // Let's implement a simple "Link" click listener effect.
    useEffect(() => {
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest('a');
            if (anchor && anchor.href && anchor.href.startsWith(window.location.origin) && anchor.target !== '_blank') {
                if (anchor.href !== window.location.href) {
                    setIsLoading(true);
                }
            }
        };

        document.addEventListener('click', handleAnchorClick);
        return () => document.removeEventListener('click', handleAnchorClick);
    }, []);


    if (!isLoading) return null;

    return (
        <div className="fixed top-0 left-0 w-full h-1 z-[100]">
            <div className="h-full bg-terracotta animate-progress-indeterminate origin-left"></div>
        </div>
    );
}
