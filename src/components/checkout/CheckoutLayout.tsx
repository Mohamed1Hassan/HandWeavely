"use client";

import { Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface CheckoutLayoutProps {
    children: React.ReactNode;
    currentStep: 'shipping' | 'payment' | 'review';
}

export default function CheckoutLayout({ children, currentStep }: CheckoutLayoutProps) {
    const steps = [
        { id: 'shipping', label: 'Shipping' },
        { id: 'payment', label: 'Payment' },
        { id: 'review', label: 'Review' },
    ];

    return (
        <div className="w-full">
            {/* Breadcrumb / Progress */}
            <div className="mb-8 pl-1">
                <nav aria-label="Progress">
                    <ol role="list" className="flex items-center">
                        {steps.map((step, stepIdx) => (
                            <li key={step.id} className={clsx(stepIdx !== steps.length - 1 ? 'pr-4 sm:pr-20' : '', 'relative')}>
                                {step.id === currentStep ? (
                                    <div className="flex items-center" aria-current="step">
                                        <span className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-accent bg-accent text-white">
                                            <span className="text-sm font-medium">{stepIdx + 1}</span>
                                        </span>
                                        <span className="ml-4 text-sm font-medium text-primary">{step.label}</span>
                                    </div>
                                ) : (
                                    // Logic for completed steps vs future steps could go here
                                    // For simplicity, we just style 'other' steps as muted if not current,
                                    // but usually you want 'completed' style. 
                                    // Assuming linear progression for this demo:
                                    <div className="flex items-center group">
                                        <span className={clsx(
                                            "flex items-center justify-center w-8 h-8 rounded-full border-2",
                                            // Simple heuristic: if step index < current step index, it's done? 
                                            // We'll behave as if only the active one is highlighted for now to keep it simple
                                            "border-gray-200 text-gray-400"
                                        )}>
                                            <span className="text-sm font-medium">{stepIdx + 1}</span>
                                        </span>
                                        <span className="ml-4 text-sm font-medium text-gray-500">{step.label}</span>
                                    </div>
                                )}

                                {stepIdx !== steps.length - 1 && (
                                    <div className="hidden sm:block absolute top-0 right-0 h-full w-5" aria-hidden="true">
                                        <svg
                                            className="h-full w-full text-gray-300"
                                            viewBox="0 0 22 80"
                                            fill="none"
                                            preserveAspectRatio="none"
                                        >
                                            <path
                                                d="M0 -2L20 40L0 82"
                                                vectorEffect="non-scaling-stroke"
                                                stroke="currentcolor"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>
            </div>

            {/* Main Content */}
            <div className="mt-4">
                {children}
            </div>
        </div>
    );
}
