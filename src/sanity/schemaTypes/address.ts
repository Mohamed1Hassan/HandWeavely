import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'address',
    title: 'Address',
    type: 'document',
    fields: [
        defineField({
            name: 'email',
            title: 'Email',
            type: 'string',
        }),
        defineField({
            name: 'type',
            title: 'Address Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Home', value: 'home' },
                    { title: 'Office', value: 'office' },
                    { title: 'Other', value: 'other' },
                ],
            },
        }),
        defineField({
            name: 'isDefault',
            title: 'Default Address',
            type: 'boolean',
            initialValue: false,
        }),
        defineField({
            name: 'name',
            title: 'Full Name',
            type: 'string',
        }),
        defineField({
            name: 'addressLine1',
            title: 'Address Line 1',
            type: 'string',
        }),
        defineField({
            name: 'addressLine2',
            title: 'Address Line 2',
            type: 'string',
        }),
        defineField({
            name: 'city',
            title: 'City',
            type: 'string',
        }),
        defineField({
            name: 'state',
            title: 'State',
            type: 'string',
        }),
        defineField({
            name: 'zip',
            title: 'ZIP / Postal Code',
            type: 'string',
        }),
        defineField({
            name: 'country',
            title: 'Country',
            type: 'string',
        }),
        defineField({
            name: 'phone',
            title: 'Phone Number',
            type: 'string',
        }),
    ],
});
