"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shippingSchema, ShippingFormData } from "@/lib/schemas/checkout";
import clsx from "clsx";

interface ShippingFormProps {
    onSubmit: (data: ShippingFormData) => void;
    initialData?: ShippingFormData;
}

export default function ShippingForm({ onSubmit, initialData }: ShippingFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ShippingFormData>({
        resolver: zodResolver(shippingSchema),
        defaultValues: initialData,
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-xl font-serif text-primary mb-6">Contact Information</h2>

            <div className="space-y-4 mb-8">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        data-testid="email-input"
                        {...register("email")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors",
                            errors.email ? "border-red-500" : "border-gray-300"
                        )}
                        placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                </div>
                <div className="flex items-center gap-2">
                    <input type="checkbox" id="newsletter" className="rounded text-accent focus:ring-accent border-gray-300" />
                    <label htmlFor="newsletter" className="text-sm text-gray-600">Email me with news and offers</label>
                </div>
            </div>

            <h2 className="text-xl font-serif text-primary mb-6">Shipping Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country/Region</label>
                    <select
                        id="country"
                        data-testid="country-select"
                        {...register("country")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none bg-white transition-colors",
                            errors.country ? "border-red-500" : "border-gray-300"
                        )}
                    >
                        <option value="">Select Country</option>
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                    </select>
                    {errors.country && <p className="mt-1 text-sm text-red-500">{errors.country.message}</p>}
                </div>

                <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                        type="text"
                        id="firstName"
                        data-testid="first-name-input"
                        {...register("firstName")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors",
                            errors.firstName ? "border-red-500" : "border-gray-300"
                        )}
                    />
                    {errors.firstName && <p className="mt-1 text-sm text-red-500">{errors.firstName.message}</p>}
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                        type="text"
                        id="lastName"
                        data-testid="last-name-input"
                        {...register("lastName")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors",
                            errors.lastName ? "border-red-500" : "border-gray-300"
                        )}
                    />
                    {errors.lastName && <p className="mt-1 text-sm text-red-500">{errors.lastName.message}</p>}
                </div>

                <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input
                        type="text"
                        id="address"
                        data-testid="address-input"
                        {...register("address")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors",
                            errors.address ? "border-red-500" : "border-gray-300"
                        )}
                        placeholder="Apartment, suite, etc."
                    />
                    {errors.address && <p className="mt-1 text-sm text-red-500">{errors.address.message}</p>}
                </div>

                <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input
                        type="text"
                        id="city"
                        data-testid="city-input"
                        {...register("city")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors",
                            errors.city ? "border-red-500" : "border-gray-300"
                        )}
                    />
                    {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city.message}</p>}
                </div>
                <div>
                    <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                    <input
                        type="text"
                        id="postalCode"
                        data-testid="zip-input"
                        {...register("zipCode")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors",
                            errors.zipCode ? "border-red-500" : "border-gray-300"
                        )}
                    />
                    {errors.zipCode && <p className="mt-1 text-sm text-red-500">{errors.zipCode.message}</p>}
                </div>

                <div className="md:col-span-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                        type="tel"
                        id="phone"
                        data-testid="phone-input"
                        {...register("phone")}
                        className={clsx(
                            "w-full px-4 py-3 border rounded-md focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors",
                            errors.phone ? "border-red-500" : "border-gray-300"
                        )}
                        placeholder="Optional"
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <button
                    type="submit"
                    className="px-8 py-3 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition-colors shadow-sm"
                >
                    Continue to Payment
                </button>
            </div>
        </form>
    );
}
