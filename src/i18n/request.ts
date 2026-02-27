import { getRequestConfig } from 'next-intl/server';

const locales = ['en'];

export default getRequestConfig(async ({ requestLocale }) => {
    // requestLocale is used with localePrefix: 'never'
    let locale = await requestLocale;

    // Fallback to default if undefined or unrecognized
    if (!locale || !locales.includes(locale)) {
        locale = 'en';
    }

    return {
        locale,
        messages: (await import(`../../messages/${locale}.json`)).default
    };
});
