import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'review',
    title: 'Review',
    type: 'document',
    fields: [
        defineField({
            name: 'product',
            title: 'Product',
            type: 'reference',
            to: [{ type: 'product' }],
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'rating',
            title: 'Rating',
            type: 'number',
            validation: (Rule) => Rule.required().min(1).max(5),
        }),
        defineField({
            name: 'comment',
            title: 'Comment',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'userName',
            title: 'User Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'userEmail',
            title: 'User Email',
            type: 'string',
        }),
        defineField({
            name: 'createdAt',
            title: 'Created At',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
        }),
        defineField({
            name: 'isApproved',
            title: 'Approved',
            type: 'boolean',
            initialValue: true, // Auto-approve for now, can change to false for moderation
            description: 'Only approved reviews will be shown on the site'
        })
    ],
    preview: {
        select: {
            title: 'userName',
            subtitle: 'product.title',
            rating: 'rating'
        },
        prepare(selection) {
            const { title, subtitle, rating } = selection
            return {
                title: `${title} (${rating}★)`,
                subtitle: subtitle
            }
        }
    }
})
