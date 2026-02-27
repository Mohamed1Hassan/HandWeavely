'use client';


// Actually, I'll stick to standard HTML/Tailwind for self-containment unless I check for a ui library. 
// The list_dir showed 'components' but I didn't verify a 'ui' folder contents. 
// I'll assume standard elements to be safe and match the specific design style tightly.

export function ProfileDetails() {
    return (
        <div className="bg-white p-8 md:p-12 shadow-sm mb-8">
            <h2 className="font-serif text-2xl text-[#2B2B2B] mb-8">Profile Details</h2>

            <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="firstName" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                            First Name
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            defaultValue="Sarah"
                            className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] focus:ring-1 focus:ring-[#C28562] outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="lastName" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                            Last Name
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            defaultValue="Anderson"
                            className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] focus:ring-1 focus:ring-[#C28562] outline-none"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                        Email Address
                    </label>
                    <input
                        type="email"
                        id="email"
                        defaultValue="sarah.anderson@email.com"
                        className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] focus:ring-1 focus:ring-[#C28562] outline-none"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                        Phone Number
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] focus:ring-1 focus:ring-[#C28562] outline-none"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="country" className="text-xs font-bold text-gray-500 tracking-wider uppercase">
                        Country
                    </label>
                    <div className="relative">
                        <select
                            id="country"
                            defaultValue="United States"
                            className="w-full bg-[#F4F1EA] border-none p-4 text-[#2B2B2B] appearance-none focus:ring-1 focus:ring-[#C28562] outline-none pr-10"
                        >
                            <option>United States</option>
                            <option>Canada</option>
                            <option>United Kingdom</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                            <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="bg-[#C28562] text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-[#A66D4D] transition-colors uppercase"
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
}
