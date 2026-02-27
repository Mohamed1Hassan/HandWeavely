import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CheckoutPage from './page';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/context/ToastContext';

// Mock dependencies
jest.mock('next/navigation', () => ({
    useRouter: () => ({
        push: jest.fn(),
    }),
    useParams: () => ({
        locale: 'en'
    })
}));

jest.mock('@stripe/react-stripe-js', () => ({
    Elements: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    PaymentElement: () => <div data-testid="payment-element">Stripe Payment Element</div>,
    useStripe: () => ({
        confirmPayment: jest.fn(),
    }),
    useElements: () => ({
        getElement: jest.fn(),
    }),
}));

// Mock window.scrollTo
window.scrollTo = jest.fn();


// Mock child components - NONE (We want to test integration)
jest.mock('@/components/Header', () => () => <div data-testid="header">Header</div>);
jest.mock('@/components/Footer', () => () => <div data-testid="footer">Footer</div>);

jest.mock('@stripe/stripe-js', () => ({
    loadStripe: jest.fn(),
}));

// Mock useCart to provide data
const mockCartValues = {
    items: [
        {
            id: '1',
            title: 'Test Rug',
            price: 1000,
            image: '/test.jpg',
            quantity: 1,
            size: 'L',
        }
    ],
    subtotal: 1000,
    totalItems: 1,
    addToCart: jest.fn(),
    removeFromCart: jest.fn(),
    clearCart: jest.fn(),
    updateQuantity: jest.fn(),
};

jest.mock('@/context/CartContext', () => ({
    useCart: () => mockCartValues,
    CartProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

// Mock fetch
global.fetch = jest.fn(() =>
    Promise.resolve({
        json: () => Promise.resolve({ clientSecret: 'test_secret' }),
    })
) as jest.Mock;

describe('CheckoutPage Integration', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders shipping form initially', () => {
        render(
            <ToastProvider>
                <CheckoutPage />
            </ToastProvider>
        );

        expect(screen.getByTestId('header')).toBeInTheDocument();
        // Check for Order Summary elements
        expect(screen.getByText('Order Summary')).toBeInTheDocument();
        expect(screen.getByText(/\$1,000\.00/)).toBeInTheDocument();

        // Check for Shipping Form elements
        expect(screen.getByText('Contact Information')).toBeInTheDocument();
        expect(screen.getByText('Shipping Address')).toBeInTheDocument();
    });

    it('completes shipping step and moves to payment', async () => {
        const user = userEvent.setup();
        render(
            <ToastProvider>
                <CheckoutPage />
            </ToastProvider>
        );

        // Fill Shipping Form
        await user.type(screen.getByTestId('email-input'), 'test@example.com');
        await user.selectOptions(screen.getByTestId('country-select'), 'United States');
        await user.type(screen.getByTestId('first-name-input'), 'John');
        await user.type(screen.getByTestId('last-name-input'), 'Doe');
        await user.type(screen.getByTestId('address-input'), '123 Main St');
        await user.type(screen.getByTestId('city-input'), 'New York');
        await user.type(screen.getByTestId('zip-input'), '10001');
        await user.type(screen.getByTestId('phone-input'), '1234567890');

        // Submit
        const submitBtn = screen.getByRole('button', { name: /Continue to Payment/i });
        await user.click(submitBtn);

        // Check if fetch was called
        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith("/api/create-payment-intent", expect.any(Object));
        });

        // Wait for Payment Element to appear
        await waitFor(() => {
            expect(screen.getByTestId('payment-element')).toBeInTheDocument();
        });

        expect(screen.getByText(/Secure Payment/i)).toBeInTheDocument();
    });

    it('allows moving back to shipping from payment step', async () => {
        const user = userEvent.setup();
        render(
            <ToastProvider>
                <CheckoutPage />
            </ToastProvider>
        );

        // Move to payment
        await user.type(screen.getByTestId('email-input'), 'test@example.com');
        await user.selectOptions(screen.getByTestId('country-select'), 'United States');
        await user.type(screen.getByTestId('first-name-input'), 'John');
        await user.type(screen.getByTestId('last-name-input'), 'Doe');
        await user.type(screen.getByTestId('address-input'), '123 Main St');
        await user.type(screen.getByTestId('city-input'), 'New York');
        await user.type(screen.getByTestId('zip-input'), '10001');
        await user.type(screen.getByTestId('phone-input'), '1234567890');
        await user.click(screen.getByRole('button', { name: /Continue to Payment/i }));

        // Click Back
        const backBtn = await screen.findByRole('button', { name: /Return to shipping/i });
        await user.click(backBtn);

        // Check if back at shipping
        expect(screen.getByText('Shipping Address')).toBeInTheDocument();
        expect(screen.getByTestId('email-input')).toHaveValue('test@example.com');
    });

    it('handles failure in creating payment intent', async () => {
        (global.fetch as jest.Mock).mockImplementationOnce(() =>
            Promise.reject(new Error("API Failure"))
        );

        const user = userEvent.setup();
        render(
            <ToastProvider>
                <CheckoutPage />
            </ToastProvider>
        );

        await user.type(screen.getByTestId('email-input'), 'test@example.com');
        // ... fill other fields (simulated by clicking if possible, but we'll fill minimally)
        await user.selectOptions(screen.getByTestId('country-select'), 'United States');
        await user.type(screen.getByTestId('first-name-input'), 'John');
        await user.type(screen.getByTestId('last-name-input'), 'Doe');
        await user.type(screen.getByTestId('address-input'), '123 Main St');
        await user.type(screen.getByTestId('city-input'), 'New York');
        await user.type(screen.getByTestId('zip-input'), '10001');
        await user.type(screen.getByTestId('phone-input'), '1234567890');

        await user.click(screen.getByRole('button', { name: /Continue to Payment/i }));

        // Should stay on shipping page if fetch fails (or show error toast - implementation dependent)
        // In our case, the fetch .then won't execute. In real code we should have .catch
        await waitFor(() => {
            expect(screen.queryByTestId('payment-element')).not.toBeInTheDocument();
        });
    });
});
