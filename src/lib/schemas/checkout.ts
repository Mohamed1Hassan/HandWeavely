import { z } from 'zod';

export const shippingSchema = z.object({
    firstName: z.string().min(2, { message: "First name is required" }),
    lastName: z.string().min(2, { message: "Last name is required" }),
    email: z.string().email({ message: "Invalid email address" }),
    address: z.string().min(5, { message: "Address is required" }),
    city: z.string().min(2, { message: "City is required" }),
    country: z.string().min(2, { message: "Country is required" }),
    zipCode: z.string().min(4, { message: "Valid Zip/Postal code is required" }),
    phone: z.string().min(10, { message: "Phone number is required" }),
});

export type ShippingFormData = z.infer<typeof shippingSchema>;
