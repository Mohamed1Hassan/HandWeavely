import { defineField, defineType } from 'sanity';

export const returnRequestType = defineType({
    name: 'returnRequest',
    title: 'Return Request',
    type: 'document',
    fields: [
        defineField({
            name: 'orderNumber',
            title: 'Order Number',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'customerName',
            title: 'Customer Name',
            type: 'string',
        }),
        defineField({
            name: 'customerEmail',
            title: 'Customer Email',
            type: 'string',
            validation: (Rule) => Rule.required().email(),
        }),
        defineField({
            name: 'reason',
            title: 'Reason for Return',
            type: 'string',
            options: {
                list: [
                    { title: 'Damaged / Defective', value: 'damaged' },
                    { title: 'Wrong Item Received', value: 'wrong_item' },
                    { title: 'Not as Described', value: 'not_as_described' },
                    { title: 'Changed My Mind', value: 'changed_mind' },
                    { title: 'Other', value: 'other' },
                ],
                layout: 'radio',
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Additional Details',
            type: 'text',
            rows: 4,
        }),
        defineField({
            name: 'images',
            title: 'Supporting Images',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
            description: 'Optional. Upload images showing defect or wrong item.',
        }),
        defineField({
            name: 'status',
            title: 'Return Status',
            type: 'string',
            options: {
                list: [
                    { title: 'Pending Review', value: 'pending' },
                    { title: 'Approved', value: 'approved' },
                    { title: 'Rejected', value: 'rejected' },
                    { title: 'Refunded', value: 'refunded' },
                ],
                layout: 'radio',
            },
            initialValue: 'pending',
        }),
        defineField({
            name: 'adminNotes',
            title: 'Admin Notes',
            type: 'text',
            rows: 3,
            description: 'Internal notes — not visible to the customer.',
        }),
        defineField({
            name: 'submittedAt',
            title: 'Submitted At',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
            readOnly: true,
        }),
    ],
    preview: {
        select: {
            title: 'orderNumber',
            subtitle: 'customerEmail',
            status: 'status',
        },
        prepare({ title, subtitle, status }) {
            const statusEmoji: Record<string, string> = {
                pending: '⏳', approved: '✅', rejected: '❌', refunded: '💸',
            };
            return {
                title: `Order #${title}`,
                subtitle: `${subtitle} — ${statusEmoji[status] ?? ''} ${status}`,
            };
        },
    },
});
