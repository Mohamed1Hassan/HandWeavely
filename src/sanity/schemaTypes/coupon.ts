import { defineField, defineType } from 'sanity';

export const couponType = defineType({
    name: 'coupon',
    title: 'Coupon',
    type: 'document',
    fields: [
        defineField({
            name: 'code',
            title: 'Coupon Code',
            type: 'string',
            validation: (Rule) => Rule.required().uppercase(),
            description: 'e.g. SAVE10 — must be unique and uppercase.',
        }),
        defineField({
            name: 'discountType',
            title: 'Discount Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Percentage (%)', value: 'percentage' },
                    { title: 'Fixed Amount ($)', value: 'fixed' },
                ],
                layout: 'radio',
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'discountValue',
            title: 'Discount Value',
            type: 'number',
            description: 'e.g. 10 means 10% off or $10 off depending on Discount Type.',
            validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
            name: 'minimumOrderValue',
            title: 'Minimum Order Value ($)',
            type: 'number',
            description: 'Optional. Coupon is only valid above this order total.',
            initialValue: 0,
        }),
        defineField({
            name: 'isActive',
            title: 'Active',
            type: 'boolean',
            initialValue: true,
        }),
        defineField({
            name: 'expiresAt',
            title: 'Expiry Date',
            type: 'datetime',
            description: 'Optional. Leave blank for no expiry.',
        }),
        defineField({
            name: 'usageLimit',
            title: 'Usage Limit',
            type: 'number',
            description: 'Optional. Max number of times this coupon can be used. Leave blank for unlimited.',
        }),
        defineField({
            name: 'usedCount',
            title: 'Times Used',
            type: 'number',
            initialValue: 0,
            readOnly: true,
        }),
    ],
    preview: {
        select: {
            title: 'code',
            discountType: 'discountType',
            discountValue: 'discountValue',
            isActive: 'isActive',
        },
        prepare({ title, discountType, discountValue, isActive }) {
            const type = discountType === 'percentage' ? `${discountValue}%` : `$${discountValue}`;
            return {
                title: title,
                subtitle: `${type} off — ${isActive ? '✅ Active' : '❌ Inactive'}`,
            };
        },
    },
});
