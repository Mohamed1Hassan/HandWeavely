import { Resend } from 'resend';
import { render } from '@react-email/components';
import { OrderConfirmationEmail } from '@/emails/OrderConfirmationEmail';

const resend = new Resend(process.env.RESEND_API_KEY);

interface OrderDetails {
    orderNumber: string;
    customerName: string;
    totalPrice: number;
    items: Array<{
        title: string;
        quantity: number;
        price: number;
    }>;
}

export async function sendOrderConfirmationEmail(to: string, orderDetails: OrderDetails) {
    if (!process.env.RESEND_API_KEY) {
        console.warn('[Email] RESEND_API_KEY not set — skipping email.');
        return null;
    }

    try {
        // Render the React Email component to an HTML string
        const html = await render(
            OrderConfirmationEmail({
                orderNumber: orderDetails.orderNumber,
                customerName: orderDetails.customerName,
                totalPrice: orderDetails.totalPrice,
                items: orderDetails.items,
            })
        );

        const { data, error } = await resend.emails.send({
            from: 'HandWeavely <orders@handweavely.com>',
            to: [to],
            subject: `Your HandWeavely Order #${orderDetails.orderNumber} is Confirmed ✓`,
            html,
        });

        if (error) {
            console.error('[Email] Failed to send order confirmation:', error);
            return null;
        }

        return data;
    } catch (error) {
        console.error('[Email] Exception sending confirmation email:', error);
        return null;
    }
}

export async function sendShippingConfirmationEmail(to: string, orderNumber: string, customerName: string, trackingNumber?: string) {
    if (!process.env.RESEND_API_KEY) {
        console.warn('[Email] RESEND_API_KEY not set — skipping shipping email.');
        return null;
    }

    try {
        const { ShippingConfirmationEmail } = await import('@/emails/ShippingConfirmationEmail');

        const html = await render(
            ShippingConfirmationEmail({
                orderNumber,
                customerName,
                trackingNumber,
            })
        );

        const { data, error } = await resend.emails.send({
            from: 'HandWeavely <orders@handweavely.com>',
            to: [to],
            // Resend requires a subject line
            subject: `Your HandWeavely Order #${orderNumber} has Shipped! 🚚`,
            html,
        });

        if (error) {
            console.error('[Email] Failed to send shipping confirmation:', error);
            return null;
        }

        return data;
    } catch (error) {
        console.error('[Email] Exception sending shipping email:', error);
        return null;
    }
}
