'use server';

import { checkAdminRole } from "@/lib/auth";
import { backendClient } from "@/sanity/lib/backendClient";
import { revalidatePath } from "next/cache";
import { sendShippingConfirmationEmail } from "@/lib/email";

export async function updateOrderStatus(orderId: string, newStatus: string) {
    try {
        // 1. Verify verify admin again for security
        await checkAdminRole();

        // 2. Patch the order in Sanity
        await backendClient
            .patch(orderId)
            .set({ status: newStatus })
            .commit();

        // 3. Trigger Email if Shipped
        if (newStatus === 'shipped') {
            const order = await backendClient.fetch(
                `*[_type == "order" && _id == $id][0] { customerEmail, orderNumber, customerName }`,
                { id: orderId }
            );

            // Note: In a real system you might prompt the admin to enter a tracking number
            // But for MVP, we just send a placeholder.
            if (order && order.customerEmail) {
                await sendShippingConfirmationEmail(
                    order.customerEmail,
                    order.orderNumber,
                    order.customerName || 'Customer'
                );
            }
        }

        // 4. Revalidate the admin page to reflect changes
        revalidatePath('/[locale]/admin', 'page');

        return { success: true };
    } catch (error) {
        console.error("Failed to update order status:", error);
        return { success: false, error: "Failed to update status" };
    }
}
