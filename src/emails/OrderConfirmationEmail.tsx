import {
    Html,
    Head,
    Preview,
    Body,
    Container,
    Section,
    Row,
    Column,
    Heading,
    Text,
    Hr,
    Img,
    Link,
    Font,
} from '@react-email/components';
import * as React from 'react';

interface OrderItem {
    title: string;
    quantity: number;
    price: number;
}

interface OrderConfirmationEmailProps {
    orderNumber: string;
    customerName: string;
    totalPrice: number;
    items: OrderItem[];
}

export function OrderConfirmationEmail({
    orderNumber,
    customerName,
    totalPrice,
    items,
}: OrderConfirmationEmailProps) {
    const previewText = `Your HandWeavely order #${orderNumber} is confirmed`;

    return (
        <Html lang="en" dir="ltr">
            <Head>
                <Font
                    fontFamily="Georgia"
                    fallbackFontFamily="serif"
                    webFont={undefined}
                    fontWeight={400}
                    fontStyle="normal"
                />
            </Head>
            <Preview>{previewText}</Preview>

            <Body style={bodyStyle}>
                <Container style={containerStyle}>

                    {/* ── HEADER ── */}
                    <Section style={headerStyle}>
                        <Heading style={brandStyle}>HandWeavely</Heading>
                        <Text style={taglineStyle}>Woven by hand. Crafted with soul.</Text>
                    </Section>

                    {/* ── HERO ── */}
                    <Section style={heroStyle}>
                        <Text style={emojiStyle}>✓</Text>
                        <Heading as="h2" style={h2Style}>Order Confirmed</Heading>
                        <Text style={greetingStyle}>
                            Thank you, {customerName}! Your order has been received and is being prepared with care.
                        </Text>
                    </Section>

                    {/* ── ORDER DETAILS ── */}
                    <Section style={sectionStyle}>
                        <Row>
                            <Column>
                                <Text style={labelStyle}>Order Number</Text>
                                <Text style={valueStyle}>#{orderNumber}</Text>
                            </Column>
                            <Column>
                                <Text style={labelStyle}>Order Total</Text>
                                <Text style={valueStyle}>${totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
                            </Column>
                        </Row>
                    </Section>

                    <Hr style={hrStyle} />

                    {/* ── ITEMS ── */}
                    <Section style={sectionStyle}>
                        <Heading as="h3" style={h3Style}>Items Ordered</Heading>
                        {items.map((item, i) => (
                            <Row key={i} style={itemRowStyle}>
                                <Column style={{ width: '70%' }}>
                                    <Text style={itemTitleStyle}>{item.title}</Text>
                                    <Text style={itemQtyStyle}>Qty: {item.quantity}</Text>
                                </Column>
                                <Column style={{ width: '30%', textAlign: 'right' }}>
                                    <Text style={itemPriceStyle}>
                                        ${(item.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                    </Text>
                                </Column>
                            </Row>
                        ))}
                    </Section>

                    <Hr style={hrStyle} />

                    {/* ── PROMISE ── */}
                    <Section style={sectionStyle}>
                        <Heading as="h3" style={h3Style}>What Happens Next?</Heading>
                        <Text style={bodyTextStyle}>
                            🎨 &nbsp;Our artisans are carefully packaging your rug for safe transit.<br />
                            📦 &nbsp;You will receive a shipping confirmation with tracking information.<br />
                            🚚 &nbsp;Estimated delivery: <strong>7–14 business days</strong>.
                        </Text>
                    </Section>

                    <Hr style={hrStyle} />

                    {/* ── CTA ── */}
                    <Section style={{ ...sectionStyle, textAlign: 'center' }}>
                        <Link href={`${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://handweavely.com'}/profile`} style={ctaStyle}>
                            View Your Orders
                        </Link>
                    </Section>

                    {/* ── FOOTER ── */}
                    <Section style={footerStyle}>
                        <Text style={footerTextStyle}>
                            Questions? Reply to this email or contact us at{' '}
                            <Link href="mailto:hello@handweavely.com" style={footerLinkStyle}>
                                hello@handweavely.com
                            </Link>
                        </Text>
                        <Text style={footerSmallStyle}>
                            © {new Date().getFullYear()} HandWeavely. All rights reserved.
                            <br />
                            Handwoven in Egypt, delivered worldwide.
                        </Text>
                    </Section>

                </Container>
            </Body>
        </Html>
    );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const bodyStyle: React.CSSProperties = {
    backgroundColor: '#f5f0e8',
    fontFamily: 'Georgia, Times New Roman, serif',
    margin: 0,
    padding: '32px 0',
};
const containerStyle: React.CSSProperties = {
    backgroundColor: '#ffffff',
    maxWidth: '600px',
    margin: '0 auto',
    borderRadius: '4px',
    overflow: 'hidden',
    border: '1px solid #e8ddd0',
};
const headerStyle: React.CSSProperties = {
    backgroundColor: '#1a1209',
    padding: '32px 40px',
    textAlign: 'center',
};
const brandStyle: React.CSSProperties = {
    color: '#c4a882',
    fontSize: '28px',
    letterSpacing: '0.15em',
    margin: 0,
    fontFamily: 'Georgia, serif',
};
const taglineStyle: React.CSSProperties = {
    color: '#8a7560',
    fontSize: '12px',
    letterSpacing: '0.1em',
    margin: '8px 0 0',
    fontStyle: 'italic',
};
const heroStyle: React.CSSProperties = {
    backgroundColor: '#faf7f2',
    padding: '40px 40px 32px',
    textAlign: 'center',
    borderBottom: '1px solid #e8ddd0',
};
const emojiStyle: React.CSSProperties = {
    fontSize: '48px',
    display: 'block',
    marginBottom: '16px',
    backgroundColor: '#c4a882',
    color: '#ffffff',
    width: '60px',
    height: '60px',
    lineHeight: '60px',
    borderRadius: '50%',
    margin: '0 auto 20px',
    textAlign: 'center',
};
const h2Style: React.CSSProperties = {
    color: '#1a1209',
    fontSize: '24px',
    margin: '0 0 12px',
    letterSpacing: '0.05em',
};
const greetingStyle: React.CSSProperties = {
    color: '#5a4a3a',
    fontSize: '15px',
    lineHeight: '1.6',
    margin: 0,
};
const sectionStyle: React.CSSProperties = {
    padding: '28px 40px',
};
const labelStyle: React.CSSProperties = {
    color: '#8a7560',
    fontSize: '11px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    margin: '0 0 4px',
};
const valueStyle: React.CSSProperties = {
    color: '#1a1209',
    fontSize: '16px',
    fontWeight: 'bold',
    margin: 0,
};
const h3Style: React.CSSProperties = {
    color: '#1a1209',
    fontSize: '16px',
    letterSpacing: '0.05em',
    margin: '0 0 16px',
    textTransform: 'uppercase',
};
const itemRowStyle: React.CSSProperties = {
    borderBottom: '1px solid #f0e8dc',
    paddingBottom: '12px',
    marginBottom: '12px',
};
const itemTitleStyle: React.CSSProperties = {
    color: '#1a1209',
    fontSize: '14px',
    margin: '0 0 2px',
    fontWeight: 'bold',
};
const itemQtyStyle: React.CSSProperties = {
    color: '#8a7560',
    fontSize: '12px',
    margin: 0,
};
const itemPriceStyle: React.CSSProperties = {
    color: '#1a1209',
    fontSize: '14px',
    margin: 0,
    textAlign: 'right',
};
const bodyTextStyle: React.CSSProperties = {
    color: '#5a4a3a',
    fontSize: '14px',
    lineHeight: '2',
    margin: 0,
};
const ctaStyle: React.CSSProperties = {
    backgroundColor: '#c4a882',
    color: '#1a1209',
    padding: '14px 32px',
    borderRadius: '2px',
    fontSize: '13px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    fontWeight: 'bold',
    display: 'inline-block',
};
const hrStyle: React.CSSProperties = {
    borderColor: '#e8ddd0',
    margin: 0,
};
const footerStyle: React.CSSProperties = {
    backgroundColor: '#1a1209',
    padding: '28px 40px',
    textAlign: 'center',
};
const footerTextStyle: React.CSSProperties = {
    color: '#8a7560',
    fontSize: '13px',
    margin: '0 0 12px',
};
const footerLinkStyle: React.CSSProperties = {
    color: '#c4a882',
    textDecoration: 'underline',
};
const footerSmallStyle: React.CSSProperties = {
    color: '#5a4a3a',
    fontSize: '11px',
    lineHeight: '1.6',
    margin: 0,
};

export default OrderConfirmationEmail;
