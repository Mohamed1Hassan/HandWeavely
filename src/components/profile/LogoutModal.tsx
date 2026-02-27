'use client';

import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface LogoutModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function LogoutModal({ isOpen, onClose }: LogoutModalProps) {
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = 'unset';
            setMounted(false);
        };
    }, [isOpen]);

    if (!mounted || !isOpen) return null;

    const handleLogout = () => {
        // Here you would typically clear auth tokens/state
        router.push('/');
    };

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
            <div
                className="bg-[#F4F1EA] w-full max-w-md p-8 shadow-xl transform transition-all border border-[#C28562]/20"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="text-center">
                    <h3 className="font-serif text-2xl text-[#2B2B2B] mb-4">
                        Sign Out
                    </h3>
                    <div className="w-12 h-0.5 bg-[#C28562] mx-auto mb-6 opacity-50"></div>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Are you sure you want to sign out? You will need to sign in again to access your account.
                    </p>

                    <div className="flex flex-col-reverse sm:flex-row gap-4 justify-center">
                        <button
                            onClick={onClose}
                            className="px-8 py-3 text-sm font-bold tracking-widest text-gray-500 hover:text-[#2B2B2B] transition-colors border border-transparent hover:border-gray-200"
                        >
                            CANCEL
                        </button>
                        <button
                            onClick={handleLogout}
                            className="px-8 py-3 text-sm font-bold tracking-widest text-white bg-[#C28562] hover:bg-[#A06A4B] transition-colors shadow-sm"
                        >
                            CONFIRM
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}
