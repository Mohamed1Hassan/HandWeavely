'use client';

import { Pencil } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AddressCardProps {
    type: string;
    isDefault?: boolean;
    name: string;
    addressLine1: string;
    addressLine2?: string;
    cityStateZip: string;
    country: string;
    phone: string;
}

export function AddressCard({
    type,
    isDefault = false,
    name,
    addressLine1,
    addressLine2,
    cityStateZip,
    country,
    phone,
}: AddressCardProps) {
    return (
        <div className={cn(
            "bg-white border p-8 relative",
            isDefault ? "border-[#C28562]" : "border-transparent shadow-sm"
        )}>
            {/* Badge */}
            <span className={cn(
                "absolute top-8 left-8 text-[10px] font-bold uppercase tracking-wider px-3 py-1",
                isDefault
                    ? "bg-[#C28562] text-white"
                    : "bg-[#EAEAEA] text-gray-500"
            )}>
                {isDefault ? 'DEFAULT' : 'SECONDARY'}
            </span>

            {/* Edit Action */}
            <button className="absolute top-8 right-8 text-gray-400 hover:text-[#C28562] transition-colors">
                <Pencil className="w-4 h-4" />
            </button>

            <div className="mt-10">
                <h3 className="font-serif text-lg text-[#2B2B2B] mb-4">{type}</h3>

                <div className="text-sm text-gray-500 space-y-1 leading-relaxed">
                    <p className="text-[#2B2B2B] mb-1">{name}</p>
                    <p>{addressLine1}</p>
                    {addressLine2 && <p>{addressLine2}</p>}
                    <p>{cityStateZip}</p>
                    <p>{country}</p>
                    <p className="mt-2">{phone}</p>
                </div>
            </div>
        </div>
    );
}
