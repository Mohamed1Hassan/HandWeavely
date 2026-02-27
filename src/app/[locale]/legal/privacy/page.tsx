import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | HandWeavely',
    description: 'How HandWeavely collects and protects your data.',
};

export default function PrivacyPage() {
    return (
        <div className="space-y-6">
            <h1 className="font-serif text-3xl md:text-4xl text-primary mb-8">Privacy Policy</h1>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">1. Information We Collect</h2>
                <p className="text-gray-600 leading-relaxed">
                    When you make a purchase or attempt to make a purchase through the Site, we collect certain information from you,
                    including your name, billing address, shipping address, payment information (including credit card numbers), email address, and phone number.
                    We refer to this information as "Order Information".
                </p>
            </section>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">2. How We Use Your Information</h2>
                <p className="text-gray-600 leading-relaxed">
                    We use the Order Information that we collect generally to fulfill any orders placed through the Site (including processing your payment information,
                    arranging for shipping, and providing you with invoices and/or order confirmations). Additionally, we use this Order Information to:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-600">
                    <li>Communicate with you;</li>
                    <li>Screen our orders for potential risk or fraud; and</li>
                    <li>When in line with the preferences you have shared with us, provide you with information or advertising relating to our products or services.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">3. Data Retention</h2>
                <p className="text-gray-600 leading-relaxed">
                    When you place an order through the Site, we will maintain your Order Information for our records unless and until you ask us to delete this information.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-serif text-primary mt-8 mb-4">4. Changes</h2>
                <p className="text-gray-600 leading-relaxed">
                    We may update this privacy policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons.
                </p>
            </section>

            <p className="text-sm text-gray-500 mt-12 pt-6 border-t border-gray-100">
                Last Updated: December 15, 2025
            </p>
        </div>
    );
}
