import { ProfileSidebar } from '@/components/profile/ProfileSidebar';
import { ProfileDetails } from '@/components/profile/ProfileDetails';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { currentUser } from '@clerk/nextjs/server';

export default async function ProfilePage() {
    const user = await currentUser();

    return (
        <div className="min-h-screen flex flex-col bg-[#F4F1EA]">
            <Header className="bg-white" />

            <div className="flex-1 pt-12 pb-24">
                <div className="container mx-auto px-4">
                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl text-[#2B2B2B] mb-2">
                            Welcome, {user?.firstName || 'Valued Member'}
                        </h1>
                        <p className="text-xs font-bold text-[#C28562] tracking-widest uppercase mb-6">
                            Member Since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recently'}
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
                                <ProfileDetails />
                            </div>
                        </main>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
