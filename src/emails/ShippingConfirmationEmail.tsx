import {
    Html,
    Head,
    Preview,
    Body,
    Container,
    Section,
    Heading,
    Text,
    Hr,
    Link,
    Font,
} from '@react-email/components';
import * as React from 'react';

interface ShippingConfirmationEmailProps {
    orderNumber: string;
    customerName: string;
    trackingNumber?: string;
}

export function ShippingConfirmationEmail({
    orderNumber,
    customerName,
    trackingNumber = 'Pending Courier Update',
}: ShippingConfirmationEmailProps) {
    const previewText = `Great news! Your HandWeavely order #${orderNumber} is on its way.`;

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
                    <Section style={headerStyle}>
                        <Heading style={brandStyle}>HandWeavely</Heading>
                    </Section>

                    <Section style={heroStyle}>
                        <Text style={emojiStyle}>🚚</Text>
                        <Heading as="h2" style={h2Style}>Your Order has Shipped!</Heading>
                        <Text style={greetingStyle}>
                            Hi {customerName}, great news! Your handcrafted rug is on its way to you.
                        </Text>
                    </Section>

                    <Section style={sectionStyle}>
                        <Text style={labelStyle}>Order Number</Text>
                        <Text style={valueStyle}>#{orderNumber}</Text>
                        <br />
                        <Text style={labelStyle}>Tracking Details</Text>
                        <Text style={valueStyle}>{trackingNumber}</Text>

                        <p style={bodyTextStyle}>
                            Please note that it may take 24–48 hours for tracking information to update on the carrier's website.
                        </p>
                    </Section>

                    <Hr style={hrStyle} />

                    <Section style={{ ...sectionStyle, textAlign: 'center' }}>
                        <Link href={`${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://handweavely.com'}/profile`} style={ctaStyle}>
                            Track Your Order
                        </Link>
                    </Section>

                    <Section style={footerStyle}>
                        <Text style={footerTextStyle}>
                            Questions? Contact us at{' '}
                            <Link href="mailto:hello@handweavely.com" style={footerLinkStyle}>
                                hello@handweavely.com
                            </Link>
                        </Text>
                        <Text style={footerSmallStyle}>
                            © {new Date().getFullYear()} HandWeavely. All rights reserved.
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

// Minimal Styles
const bodyStyle: React.CSSProperties = { backgroundColor: '#f5f0e8', fontFamily: 'Georgia, Times New Roman, serif', margin: 0, padding: '32px 0' };
const containerStyle: React.CSSProperties = { backgroundColor: '#ffffff', maxWidth: '600px', margin: '0 auto', borderRadius: '4px', border: '1px solid #e8ddd0' };
const headerStyle: React.CSSProperties = { backgroundColor: '#1a1209', padding: '32px 40px', textAlign: 'center' };
const brandStyle: React.CSSProperties = { color: '#c4a882', fontSize: '28px', letterSpacing: '0.15em', margin: 0 };
const heroStyle: React.CSSProperties = { backgroundColor: '#faf7f2', padding: '40px 40px 32px', textAlign: 'center', borderBottom: '1px solid #e8ddd0' };
const emojiStyle: React.CSSProperties = { fontSize: '48px', display: 'block', marginBottom: '16px' };
const h2Style: React.CSSProperties = { color: '#1a1209', fontSize: '24px', margin: '0 0 12px' };
const greetingStyle: React.CSSProperties = { color: '#5a4a3a', fontSize: '15px', lineHeight: '1.6', margin: 0 };
const sectionStyle: React.CSSProperties = { padding: '28px 40px' };
const labelStyle: React.CSSProperties = { color: '#8a7560', fontSize: '11px', textTransform: 'uppercase', margin: '0 0 4px' };
const valueStyle: React.CSSProperties = { color: '#1a1209', fontSize: '16px', fontWeight: 'bold', margin: 0 };
const bodyTextStyle: React.CSSProperties = { color: '#5a4a3a', fontSize: '14px', lineHeight: '2', marginTop: '16px' };
const hrStyle: React.CSSProperties = { borderColor: '#e8ddd0', margin: 0 };
const ctaStyle: React.CSSProperties = { backgroundColor: '#c4a882', color: '#1a1209', padding: '14px 32px', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' };
const footerStyle: React.CSSProperties = { backgroundColor: '#1a1209', padding: '28px 40px', textAlign: 'center' };
const footerTextStyle: React.CSSProperties = { color: '#8a7560', fontSize: '13px', margin: '0 0 12px' };
const footerLinkStyle: React.CSSProperties = { color: '#c4a882', textDecoration: 'underline' };
const footerSmallStyle: React.CSSProperties = { color: '#5a4a3a', fontSize: '11px', margin: 0 };

export default ShippingConfirmationEmail;
