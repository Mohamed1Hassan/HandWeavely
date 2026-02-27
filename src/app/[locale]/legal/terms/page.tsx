import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service | HandWeavely',
    description: 'Terms and conditions for using HandWeavely.',
};

export default function TermsPage() {
    return (
        <div className="space-y-6">
            <h1 className="font-serif text-3xl md:text-4xl text-primary mb-8">Terms of Service</h1>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">1. Introduction</h2>
                <p className="text-gray-600 leading-relaxed">
                    Welcome to HandWeavely. By accessing our website, you agree to be bound by these Terms of Service.
                    Please read them carefully before using our services. If you do not agree with any part of these terms,
                    you may not access the website.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">2. Products and Services</h2>
                <p className="text-gray-600 leading-relaxed">
                    HandWeavely specializes in authentic, handcrafted Moroccan rugs and textiles.
                    We make every effort to display as accurately as possible the colors and images of our products that appear at the store.
                    We cannot guarantee that your computer monitor's display of any color will be accurate.
                </p>
                <p className="text-gray-600 leading-relaxed mt-4">
                    All products are subject to availability, and we reserve the right to impose quantity limits on any order, to reject all or part of an order,
                    and to discontinue products without notice, even if you have already placed your order.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">3. Pricing and Payment</h2>
                <p className="text-gray-600 leading-relaxed">
                    All prices are shown in USD unless otherwise noted. We accept major credit cards, PayPal, and other secure payment methods tailored to your region.
                    Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof)
                    without notice at any time.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">4. Shipping and Returns</h2>
                <p className="text-gray-600 leading-relaxed">
                    We ship globally. Delivery times may vary depending on your location and customs processing.
                    If you are not completely satisfied with your purchase, you may return it within 30 days of receipt for a refund or exchange,
                    subject to our Return Policy. Items must be returned in their original condition.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">5. Contact Information</h2>
                <p className="text-gray-600 leading-relaxed">
                    Questions about the Terms of Service should be sent to us at support@handweavely.com.
                </p>
            </section>

            <p className="text-sm text-gray-500 mt-12 pt-6 border-t border-gray-100">
                Last Updated: December 15, 2025
            </p>
        </div>
    );
}
