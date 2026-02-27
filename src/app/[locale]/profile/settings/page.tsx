'use client';

import { ChangePassword } from '@/components/profile/ChangePassword';
import { ProfileSidebar } from '@/components/profile/ProfileSidebar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SettingsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-[#F4F1EA]">
            <Header className="bg-white" />

            <div className="flex-1 pt-12 pb-24">
                <div className="container mx-auto px-4">
                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className="font-serif text-4xl md:text-5xl text-[#2B2B2B] mb-2">Account Settings</h1>
                        <p className="text-xs font-bold text-[#C28562] tracking-widest uppercase mb-6">
                            Manage Your Security & Preferences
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
                            <div className="space-y-12">
                                <div>
                                    <h2 className="font-serif text-2xl text-[#2B2B2B] mb-6">Security</h2>
                                    <div className="w-12 h-0.5 bg-[#C28562] mb-8"></div>
                                    <p className="text-gray-600 mb-8">
                                        Update your password and manage account security settings.
                                    </p>

                                    <ChangePassword />
                                </div>

                                <div className="bg-white p-8 border border-gray-100 shadow-sm">
                                    <h3 className="font-serif text-xl text-[#2B2B2B] mb-6">Notification Preferences</h3>
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-[#2B2B2B] font-medium">Order Updates</p>
                                                <p className="text-sm text-gray-500">Receive emails about your order status.</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#C28562] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C28562]"></div>
                                            </label>
                                        </div>

                                        <div className="h-px bg-gray-100"></div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-[#2B2B2B] font-medium">New Collections</p>
                                                <p className="text-sm text-gray-500">Get notified when we launch new handcrafted pieces.</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#C28562] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C28562]"></div>
                                            </label>
                                        </div>

                                        <div className="h-px bg-gray-100"></div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-[#2B2B2B] font-medium">Promotions & Offers</p>
                                                <p className="text-sm text-gray-500">Receive exclusive offers and discounts.</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#C28562] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C28562]"></div>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-red-50 p-8 border border-red-100 shadow-sm">
                                    <h3 className="font-serif text-xl text-red-800 mb-4">Danger Zone</h3>
                                    <p className="text-sm text-red-600 mb-6">
                                        Once you delete your account, there is no going back. Please be certain.
                                    </p>
                                    <button className="text-sm font-bold text-red-600 border border-red-200 px-6 py-3 hover:bg-red-100 transition-colors uppercase tracking-widest">
                                        Delete Account
                                    </button>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
