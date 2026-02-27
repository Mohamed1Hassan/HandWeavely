import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import FAQ from "@/components/FAQ";
import { Mail, Phone, MapPin, Check, Instagram, Linkedin, Facebook, Twitter } from "lucide-react";

export default function Contact() {
    return (
        <main className="min-h-screen bg-[#FAF7F0]">
            <Header />

            {/* Hero Section */}
            <section className="relative py-32 px-4 md:px-12 w-full flex items-center justify-center min-h-[60vh]">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/assets/contact_hero.png"
                        alt="Contact HandWeavely"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                    />
                    {/* Light overlay for text contrast without hiding texture */}
                    <div className="absolute inset-0 bg-[#FAF7F0]/40" />
                </div>

                {/* Content */}
                <div className="relative z-10 container mx-auto text-center max-w-2xl">
                    <h1 className="font-serif text-5xl md:text-7xl text-[#3A2D28] mb-8">
                        Contact Us
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                        We&apos;d love to hear from you. Whether you have questions about our
                        handcrafted rugs or wish to discuss a custom commission, our team is here
                        to help.
                    </p>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-24 px-6 md:px-12 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center">

                        {/* Email */}
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-[#F4F1EA] flex items-center justify-center mb-6">
                                <Mail className="w-6 h-6 text-[#3A2D28]" />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-4">Email Us</h3>
                            <a href="mailto:hello@handweavely.com" className="text-[#A65D57] hover:underline mb-2 block">
                                hello@handweavely.com
                            </a>
                            <p className="text-gray-500 font-light text-sm">
                                We respond within 24 hours
                            </p>
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-[#F4F1EA] flex items-center justify-center mb-6">
                                <Phone className="w-6 h-6 text-[#3A2D28]" />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-4">Call Us</h3>
                            <a href="tel:+15551234567" className="text-gray-600 mb-2 block hover:text-[#A65D57] transition-colors">
                                +1 (555) 123-4567
                            </a>
                            <p className="text-gray-500 font-light text-sm">
                                Mon - Fri, 9am - 6pm EST
                            </p>
                        </div>

                        {/* Visit */}
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-[#F4F1EA] flex items-center justify-center mb-6">
                                <MapPin className="w-6 h-6 text-[#3A2D28]" />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-4">Visit Our Studio</h3>
                            <p className="text-gray-600 mb-2">
                                123 Artisan Lane
                            </p>
                            <p className="text-gray-500 font-light text-sm">
                                Brooklyn, NY 11201
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Send Us a Message */}
            <section className="py-24 px-4 md:px-12 bg-[#FAF7F0]">
                <div className="container mx-auto max-w-4xl">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-4xl text-[#3A2D28] mb-4">Send Us a Message</h2>
                        <p className="text-gray-500 font-light">
                            Fill out the form below and we&apos;ll get back to you as soon as possible
                        </p>
                    </div>

                    <div className="bg-white p-8 md:p-12 shadow-sm rounded-sm">
                        <form className="space-y-8">
                            {/* Name Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                                        First Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#A65D57] transition-colors bg-transparent placeholder-gray-300"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                                        Last Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#A65D57] transition-colors bg-transparent placeholder-gray-300"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label htmlFor="email" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#A65D57] transition-colors bg-transparent placeholder-gray-300"
                                />
                            </div>

                            {/* Phone */}
                            <div className="space-y-2">
                                <label htmlFor="phone" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#A65D57] transition-colors bg-transparent placeholder-gray-300"
                                />
                            </div>

                            {/* Subject */}
                            <div className="space-y-2">
                                <label htmlFor="subject" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    Subject
                                </label>
                                <select
                                    id="subject"
                                    className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#A65D57] transition-colors bg-transparent text-gray-700"
                                    defaultValue="General Inquiry"
                                >
                                    <option value="General Inquiry">General Inquiry</option>
                                    <option value="Custom Commission">Custom Commission</option>
                                    <option value="Order Status">Order Status</option>
                                    <option value="Wholesale">Wholesale</option>
                                </select>
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label htmlFor="message" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    Your Message *
                                </label>
                                <textarea
                                    id="message"
                                    rows={6}
                                    className="w-full border border-gray-200 p-4 focus:outline-none focus:border-[#A65D57] transition-colors bg-transparent resize-none mt-2 placeholder-gray-300"
                                />
                            </div>

                            <div className="text-center pt-4">
                                <button
                                    type="submit"
                                    className="bg-[#8B735B] hover:bg-[#725C47] text-white font-bold uppercase text-sm tracking-widest px-12 py-4 shadow-sm transition-all transform hover:-translate-y-0.5"
                                >
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Wholesale & Trade Program */}
            <section className="py-24 px-4 md:px-12 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <div className="relative h-[400px] lg:h-[500px] w-full">
                            <Image
                                src="/assets/wholesale_loom.png"
                                alt="Traditional wooden loom"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover shadow-sm"
                            />
                        </div>

                        {/* Content */}
                        <div className="space-y-8">
                            <h2 className="font-serif text-4xl text-[#3A2D28]">
                                Wholesale & Trade Program
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg font-light">
                                Are you an interior designer, architect, or retailer interested in our
                                handcrafted rugs? We offer exclusive trade pricing and dedicated support
                                for professionals.
                            </p>

                            <ul className="space-y-4">
                                {[
                                    "Exclusive trade discount pricing",
                                    "Dedicated account manager",
                                    "Custom sizing and colorways",
                                    "Priority production scheduling"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center space-x-3 text-gray-600">
                                        <span className="text-[#8B735B]">
                                            <Check className="w-5 h-5" />
                                        </span>
                                        <span className="font-light">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className="border border-[#8B735B] text-[#8B735B] hover:bg-[#8B735B] hover:text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-4 transition-all duration-300">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Custom Commissions */}
            <section className="py-24 px-4 md:px-12 bg-[#FAF7F0]">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Content */}
                        <div className="space-y-8 order-2 lg:order-1">
                            <h2 className="font-serif text-4xl text-[#3A2D28]">
                                Custom Commissions
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg font-light">
                                Every rug we create is a unique work of art. If you have a specific vision in
                                mind, our master artisans can bring it to life with custom colors, patterns,
                                and dimensions tailored to your space.
                            </p>

                            <div className="space-y-8 mt-8">
                                {/* Step 1 */}
                                <div className="flex items-start space-x-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center font-serif text-[#3A2D28] text-xl shadow-sm">
                                        1
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-xl text-[#3A2D28] mb-2">Consultation</h3>
                                        <p className="text-gray-600 font-light text-sm">
                                            Share your vision and requirements with our design team
                                        </p>
                                    </div>
                                </div>

                                {/* Step 2 */}
                                <div className="flex items-start space-x-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center font-serif text-[#3A2D28] text-xl shadow-sm">
                                        2
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-xl text-[#3A2D28] mb-2">Design Proposal</h3>
                                        <p className="text-gray-600 font-light text-sm">
                                            Receive detailed sketches and material samples
                                        </p>
                                    </div>
                                </div>

                                {/* Step 3 */}
                                <div className="flex items-start space-x-6">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center font-serif text-[#3A2D28] text-xl shadow-sm">
                                        3
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-xl text-[#3A2D28] mb-2">Handcrafted Creation</h3>
                                        <p className="text-gray-600 font-light text-sm">
                                            Your rug is woven by skilled artisans over 8-12 weeks
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button className="bg-[#8B735B] hover:bg-[#725C47] text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-4 transition-all duration-300 shadow-sm mt-4">
                                Start Your Project
                            </button>
                        </div>

                        {/* Image */}
                        <div className="relative h-[400px] lg:h-[600px] w-full order-1 lg:order-2">
                            <Image
                                src="/assets/custom_commissions.png"
                                alt="Artisan hands weaving custom rug"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover shadow-sm"
                            />
                        </div>
                    </div>
                </div>
            </section>



            <FAQ />

            {/* Follow Our Journey */}
            <section className="py-24 px-4 md:px-12 bg-[#FAF7F0]">
                <div className="container mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-4xl text-[#3A2D28] mb-4">Follow Our Journey</h2>
                        <p className="text-gray-500 font-light mb-8">
                            Connect with us on social media to see our latest creations and behind-the-scenes craftsmanship
                        </p>

                        {/* Social Icons */}
                        <div className="flex justify-center space-x-6">
                            {[
                                { icon: Instagram, href: "#" },
                                { icon: Linkedin, href: "#" },
                                { icon: Facebook, href: "#" },
                                { icon: Twitter, href: "#" }
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="w-12 h-12 rounded-full border border-[#8B735B] text-[#8B735B] flex items-center justify-center hover:bg-[#8B735B] hover:text-white transition-all duration-300"
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Image Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="relative h-64 md:h-80 group overflow-hidden">
                            <Image
                                src="/assets/social_texture.png"
                                alt="Rug texture detail"
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                        <div className="relative h-64 md:h-80 group overflow-hidden">
                            <Image
                                src="/assets/social_weaving.png"
                                alt="Weaving process"
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                        <div className="relative h-64 md:h-80 group overflow-hidden">
                            <Image
                                src="/assets/social_room.png"
                                alt="Rug in room setting"
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                        <div className="relative h-64 md:h-80 group overflow-hidden">
                            <Image
                                src="/assets/social_yarn.jpg"
                                alt="Colorful yarn skeins"
                                fill
                                sizes="(max-width: 768px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                    </div>
                </div>
            </section>



            {/* Stay Connected */}
            <section className="py-24 px-4 md:px-12 bg-white border-t border-gray-50">
                <div className="container mx-auto max-w-3xl text-center">
                    <h2 className="font-serif text-4xl text-[#3A2D28] mb-4">Stay Connected</h2>
                    <p className="text-gray-500 font-light mb-10">
                        Subscribe to receive updates on new collections, artisan stories, and exclusive offers
                    </p>

                    <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto mb-6">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 border border-gray-200 py-3 px-6 focus:outline-none focus:border-[#8B735B] transition-colors bg-white placeholder-gray-400 font-light text-gray-700"
                        />
                        <button
                            type="submit"
                            className="bg-[#8B735B] hover:bg-[#725C47] text-white font-bold uppercase text-xs tracking-[0.2em] px-8 py-4 transition-all duration-300 shadow-sm whitespace-nowrap"
                        >
                            Subscribe
                        </button>
                    </form>

                    <p className="text-gray-400 text-xs font-light">
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </div>
            </section>

            {/* Visit Our Studio */}
            <section
                className="py-24 px-4 md:px-12 relative"
                style={{
                    backgroundColor: '#EBE8E4',
                    backgroundImage: 'linear-gradient(#D6D1C9 1px, transparent 1px), linear-gradient(90deg, #D6D1C9 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            >
                <div className="container mx-auto max-w-lg relative z-10">
                    <div className="bg-white p-12 text-center shadow-md border border-gray-100/50">
                        <div className="w-16 h-16 rounded-full bg-[#8B735B] text-white flex items-center justify-center mx-auto mb-6">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <h2 className="font-serif text-3xl text-[#3A2D28] mb-6">Visit Our Studio</h2>
                        <div className="space-y-1 mb-6">
                            <p className="text-gray-600 font-light">123 Artisan Lane</p>
                            <p className="text-gray-600 font-light">Brooklyn, NY 11201</p>
                        </div>
                        <p className="text-gray-400 font-light text-xs italic mb-8">
                            By appointment only
                        </p>
                        <button className="border border-[#8B735B] text-[#8B735B] hover:bg-[#8B735B] hover:text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-4 transition-all duration-300 w-full md:w-auto">
                            Schedule a Visit
                        </button>
                    </div>
                </div>
            </section>

            {/* Ready to Start CTA */}
            <section className="py-24 px-4 md:px-12 bg-[#FAF7F0]">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="font-serif text-4xl text-[#3A2D28] mb-6">Ready to Start Your Project?</h2>
                    <p className="text-gray-500 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
                        Whether you&apos;re looking for a signature piece from our collection or dreaming of a custom creation, we&apos;re
                        here to help you find the perfect handcrafted rug for your space.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center gap-6">
                        <button className="bg-[#8B735B] hover:bg-[#725C47] text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-5 transition-all duration-300 shadow-sm">
                            Browse Collections
                        </button>
                        <button className="border border-[#8B735B] text-[#8B735B] hover:bg-[#8B735B] hover:text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-5 transition-all duration-300">
                            Request Consultation
                        </button>
                    </div>
                </div>
            </section>





            <Footer />
        </main >
    );
}
