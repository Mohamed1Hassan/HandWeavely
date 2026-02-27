import { ProfileSidebar } from '@/components/profile/ProfileSidebar';
import { AddressCard } from '@/components/profile/AddressCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { currentUser } from '@clerk/nextjs/server';
import { getUserAddresses } from '@/lib/sanityQueries';
import Link from 'next/link';

export default async function AddressesPage() {
    const user = await currentUser();
    const email = user?.emailAddresses[0]?.emailAddress || '';

    const addresses = email ? await getUserAddresses(email) : [];

    return (
        <div className="min-h-screen flex flex-col bg-[#F4F1EA]">
            <Header className="bg-white" />

            <div className="flex-1 pt-12 pb-24">
                <div className="container mx-auto px-4">
                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl text-[#2B2B2B] mb-2">Saved Addresses</h1>
                        <p className="text-xs font-bold text-[#C28562] tracking-widest uppercase mb-6">
                            Manage Your Shipping Locations
                        </p>
                        <div className="w-12 h-0.5 bg-[#C28562] mx-auto opacity-50"></div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 md:gap-16 max-w-6xl mx-auto">
                        {/* Sidebar */}
                        <aside>
                            <ProfileSidebar />
                        </aside>

                        {/* Main Content */}
                        <main className="flex-1">
                            <div className="space-y-8">
                                <div className="flex justify-between items-center mb-6 text-center md:text-left flex-col md:flex-row gap-4">
                                    <h2 className="font-serif text-2xl text-[#2B2B2B]">Saved Addresses</h2>
                                    <button className="border border-[#2B2B2B] text-[#2B2B2B] px-6 py-2 text-[10px] font-bold tracking-wider hover:bg-[#2B2B2B] hover:text-white transition-colors uppercase">
                                        ADD NEW ADDRESS
                                    </button>
                                </div>

                                {addresses.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {addresses.map((address) => (
                                            <AddressCard
                                                key={address._id}
                                                type={address.type}
                                                isDefault={address.isDefault}
                                                name={address.name}
                                                addressLine1={address.addressLine1}
                                                addressLine2={address.addressLine2}
                                                cityStateZip={`${address.city}, ${address.state} ${address.zip}`}
                                                country={address.country}
                                                phone={address.phone}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-white border border-[#EAEAEA] p-12 text-center">
                                        <p className="text-gray-500 mb-6 font-serif text-lg">You haven't saved any addresses yet.</p>
                                        <button className="border border-[#2B2B2B] text-[#2B2B2B] px-8 py-3 text-xs font-bold tracking-widest hover:bg-[#2B2B2B] hover:text-white transition-colors uppercase">
                                            ADD YOUR FIRST ADDRESS
                                        </button>
                                    </div>
                                )}
                            </div>
                        </main>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
