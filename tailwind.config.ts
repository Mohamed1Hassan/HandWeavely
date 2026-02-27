import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: "#2B2B2B", // Deep Charcoal
                secondary: "#DCC9B6", // Sand
                accent: "#C49A6C", // Antique Gold
                terracotta: "#A65A3A",
                olive: "#7C8A5A",
                cream: "#F4F1EA",
            },
            fontFamily: {
                serif: ['var(--font-playfair)', 'serif'],
                sans: ['var(--font-inter)', 'sans-serif'],
            },
            backgroundImage: {
                'texture-paper': "url('/assets/texture_aged_paper.png')",
            },
            keyframes: {
                'slide-down': {
                    '0%': { transform: 'translateY(-100%)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                'slide-in-right': {
                    '0%': { transform: 'translateX(100%)', opacity: '0' },
                    '100%': { transform: 'translateX(0)', opacity: '1' },
                },
                'progress-indeterminate': {
                    '0%': { transform: 'scaleX(0)' },
                    '50%': { transform: 'scaleX(0.5)' },
                    '100%': { transform: 'scaleX(1)', opacity: '0' },
                },
                'shimmer': {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(100%)' },
                }
            },
            animation: {
                'slide-down': 'slide-down 0.3s ease-out forwards',
                'slide-in-right': 'slide-in-right 0.3s ease-out forwards',
                'progress-indeterminate': 'progress-indeterminate 2s cubic-bezier(0.4, 0, 0.2, 1) infinite',
                'shimmer': 'shimmer 1.8s ease-in-out infinite',
            }
        },
    },
    plugins: [],
};
export default config;
