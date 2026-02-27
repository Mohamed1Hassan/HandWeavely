import { checkRateLimit } from '../rateLimit';

describe('checkRateLimit', () => {
    const key = 'test-ip';

    beforeEach(() => {
        // Since store is a module-level constant and not exported, 
        // we might need to use different keys or wait for windows in real tests.
        // For unit testing, we can use jest.useFakeTimers().
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('should allow requests within the limit', () => {
        const uniqueKey = 'key1';
        expect(checkRateLimit(uniqueKey, 2, 1000)).toBe(true);
        expect(checkRateLimit(uniqueKey, 2, 1000)).toBe(true);
    });

    it('should block requests exceeding the limit', () => {
        const uniqueKey = 'key2';
        checkRateLimit(uniqueKey, 2, 1000); // 1
        checkRateLimit(uniqueKey, 2, 1000); // 2
        expect(checkRateLimit(uniqueKey, 2, 1000)).toBe(false); // 3
    });

    it('should reset after the window has passed', () => {
        const uniqueKey = 'key3';
        checkRateLimit(uniqueKey, 1, 1000); // 1
        expect(checkRateLimit(uniqueKey, 1, 1000)).toBe(false); // blocked

        jest.advanceTimersByTime(1001);

        expect(checkRateLimit(uniqueKey, 1, 1000)).toBe(true); // allowed again
    });
});
