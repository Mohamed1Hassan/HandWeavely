'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';

interface WishlistCardProps {
  image: string;
  title: string;
  size: string;
  price: string;
  stockStatus?: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
}

export function WishlistCard({
  image,
  title,
  size,
  price,
  stockStatus = 'IN_STOCK',
}: WishlistCardProps) {
  return (
    <div className="group bg-white p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="relative mb-4 overflow-hidden aspect-square">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm">
          <Heart className="w-4 h-4 text-[#C28562] fill-current" />
        </button>
      </div>

      <div className="space-y-1 mb-4">
        <h3 className="font-serif text-[#2B2B2B] text-lg">{title}</h3>
        <p className="text-xs text-gray-500">{size}</p>
        <p className="text-[#C28562] font-base">{price}</p>

        <div className="pt-2">
          {stockStatus === 'IN_STOCK' && (
            <span className="text-[10px] font-bold text-green-600 tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
              IN STOCK
            </span>
          )}
          {stockStatus === 'LOW_STOCK' && (
            <span className="text-[10px] font-bold text-orange-500 tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              LOW STOCK
            </span>
          )}
          {stockStatus === 'OUT_OF_STOCK' && (
            <span className="text-[10px] font-bold text-gray-400 tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
              OUT OF STOCK
            </span>
          )}
        </div>
      </div>

      <button className="w-full bg-[#2B2B2B] text-white py-3 text-[10px] font-bold tracking-wider hover:bg-black transition-colors uppercase">
        ADD TO CART
      </button>
    </div>
  );
}
