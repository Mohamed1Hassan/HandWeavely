'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

import { Order } from '@/types';
import Link from 'next/link';

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const { orderNumber, orderDate, status, items, totalPrice } = order;
  const firstItem = items[0];
  const otherItemsCount = items.length - 1;
  const formattedDate = new Date(orderDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  return (
    <div className="bg-white border border-[#EAEAEA] p-6 mb-6">
      <div className="flex justify-between items-start border-b border-[#EAEAEA] pb-4 mb-4">
        <div>
          <h3 className="font-serif text-[#C28562] font-semibold text-lg">
            Order #{orderNumber}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Placed on {formattedDate}
          </p>
        </div>
        <span className={cn(
          "px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider",
          status === 'delivered' ? "bg-[#B0B7A6]" : "bg-[#C28562]"
        )}>
          {status}
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="relative w-full md:w-32 h-32 flex-shrink-0">
          <Image
            src={firstItem?.product.image || '/assets/collection_oushak_light.jpg'}
            alt={firstItem?.product.title || 'Product'}
            fill
            className="object-cover"
          />
        </div>

        <div className="flex-1">
          <h4 className="font-serif text-[#2B2B2B] text-lg mb-2">
            {firstItem?.product.title}
            {otherItemsCount > 0 && <span className="text-sm text-gray-400 ml-2">and {otherItemsCount} more item(s)</span>}
          </h4>
          <div className="space-y-1 text-xs text-gray-500 mb-4">
            <p>Size: {firstItem?.size || 'N/A'}</p>
            <p>Quantity: {firstItem?.quantity}</p>
          </div>
          <p className="text-[#C28562] font-base mb-6">
            ${totalPrice.toLocaleString()}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/profile/orders/${orderNumber}`}
              className="px-4 py-2 border border-[#EAEAEA] text-[10px] font-bold text-gray-600 tracking-wider hover:bg-gray-50 transition-colors uppercase"
            >
              VIEW DETAILS
            </Link>
            {status === 'delivered' ? (
              <button className="px-4 py-2 border border-[#EAEAEA] text-[10px] font-bold text-gray-600 tracking-wider hover:bg-gray-50 transition-colors uppercase">
                TRACK SHIPMENT
              </button>
            ) : (
              <button className="px-4 py-2 border border-[#EAEAEA] text-[10px] font-bold text-gray-600 tracking-wider hover:bg-gray-50 transition-colors uppercase">
                CONTACT SUPPORT
              </button>
            )}
            {status === 'delivered' && (
              <button className="px-4 py-2 border border-[#EAEAEA] text-[10px] font-bold text-gray-600 tracking-wider hover:bg-gray-50 transition-colors uppercase">
                LEAVE REVIEW
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
