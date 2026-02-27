import Link from "next/link";

export default function NotFound() {
    return (
        <html lang="en">
            <body className="bg-[#FDFBF7]">
                <main className="min-h-screen flex flex-col items-center justify-center text-center p-6">
                    <h1 className="text-6xl font-serif text-primary mb-4">404</h1>
                    <h2 className="text-2xl font-serif text-primary mb-6">Page Not Found</h2>
                    <p className="text-gray-600 mb-8 max-w-md">
                        The page you are looking for doesn't exist or has been moved.
                    </p>
                    <Link
                        href="/"
                        className="px-8 py-3 bg-primary text-white rounded-md font-medium hover:bg-primary/90 transition-colors"
                    >
                        Return Home
                    </Link>
                </main>
            </body>
        </html>
    );
}
