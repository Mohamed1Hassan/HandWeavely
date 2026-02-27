'use client';

export function ChangePassword() {
    return (
        <div className="bg-white p-8 md:p-12 shadow-sm">
            <h2 className="font-serif text-2xl text-[#2B2B2B] mb-8">Change Password</h2>

            <form className="space-y-6">
                <div className="space-y-2">
                    <label htmlFor="currentPassword" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                        Current Password
                    </label>
                    <input
                        type="password"
                        id="currentPassword"
                        className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] focus:ring-1 focus:ring-[#C28562] outline-none"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="newPassword" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                        New Password
                    </label>
                    <input
                        type="password"
                        id="newPassword"
                        className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] focus:ring-1 focus:ring-[#C28562] outline-none"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                        Confirm New Password
                    </label>
                    <input
                        type="password"
                        id="confirmPassword"
                        className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] focus:ring-1 focus:ring-[#C28562] outline-none"
                    />
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="bg-[#2B2B2B] text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-black transition-colors uppercase"
                    >
                        Update Password
                    </button>
                </div>
            </form>
        </div>
    );
}
