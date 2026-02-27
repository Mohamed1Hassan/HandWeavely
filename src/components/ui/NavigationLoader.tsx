'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function NavigationLoader() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isLoading, setIsLoading] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Stop loading when navigation completes
    useEffect(() => {
        setIsLoading(false);
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, [pathname, searchParams]);

    // Start loading on link click
    useEffect(() => {
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest('a');

            if (
                anchor &&
                anchor.href &&
                anchor.href.startsWith(window.location.origin) &&
                anchor.target !== '_blank' &&
                !anchor.hasAttribute('download') &&
                !e.ctrlKey && !e.shiftKey && !e.metaKey && !e.altKey
            ) {
                const currentUrl = window.location.href.split('#')[0];
                const targetUrl = anchor.href.split('#')[0];

                if (currentUrl !== targetUrl) {
                    // Show loader after 150ms to avoid flicker on fast routes
                    timerRef.current = setTimeout(() => {
                        setIsLoading(true);
                    }, 150);
                }
            }
        };

        document.addEventListener('click', handleAnchorClick);
        return () => {
            document.removeEventListener('click', handleAnchorClick);
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    if (!isLoading) return null;

    return (
        <div className="fixed top-0 left-0 w-full h-[3px] z-[9999] bg-terracotta/20">
            <div className="h-full bg-gradient-to-r from-terracotta via-accent to-terracotta animate-[progress-indeterminate_1.8s_ease-in-out_infinite] origin-left shadow-[0_0_8px_rgba(166,90,58,0.6)]" />
        </div>
    );
}

