import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { HeartHandshake, Leaf, Star } from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';

export default function About() {
    const t = useTranslations('AboutPage');
    const locale = useLocale();

    return (
        <main className="min-h-screen bg-cream">
            <Header />

            {/* Hero Section */}
            <div className="relative h-[85vh] w-full flex items-center justify-center text-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/assets/about_hero.jpg"
                        alt="Weaving Loom"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative z-10 container mx-auto px-4 md:px-12 max-w-4xl">
                    <h1 className="font-serif text-6xl md:text-8xl text-white mb-6">{t('title')}</h1>
                    <p className="text-lg md:text-xl text-white/90 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
                        {t('subtitle')}
                    </p>
                    <Link
                        href="/heritage"
                        className="inline-block bg-[#A65D57] text-white text-sm tracking-widest font-medium py-4 px-10 hover:bg-[#8e4d48] transition-colors uppercase"
                    >
                        {t('exploreHeritage')}
                    </Link>
                </div>
            </div>

            {/* Mission & Values Intro */}
            <section className="py-24 px-4 md:px-12 bg-white">
                <div className="container mx-auto text-center max-w-3xl">
                    <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] mb-8">
                        {t('mission')}
                    </h2>
                    <div className="w-24 h-0.5 bg-[#A65D57] mx-auto mb-12 opacity-50" />

                    <p className="text-lg text-gray-600 font-light leading-relaxed mb-16">
                        {t('missionDesc')}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Value 1 */}
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-[#E6DCC5] flex items-center justify-center mb-6">
                                <HeartHandshake className="w-8 h-8 text-[#A65D57]" />
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-3">{t('ethical')}</h3>
                            <p className="text-gray-500 font-light text-sm max-w-xs">
                                {t('ethicalDesc')}
                            </p>
                        </div>

                        {/* Value 2 */}
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-[#E6DCC5] flex items-center justify-center mb-6">
                                <Leaf className="w-8 h-8 text-[#A65D57]" />
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-3">{t('sustainability')}</h3>
                            <p className="text-gray-500 font-light text-sm max-w-xs">
                                {t('sustainabilityDesc')}
                            </p>
                        </div>

                        {/* Value 3 */}
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-[#E6DCC5] flex items-center justify-center mb-6">
                                <Star className="w-8 h-8 text-[#A65D57]" />
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-3">{t('preservation')}</h3>
                            <p className="text-gray-500 font-light text-sm max-w-xs">
                                {t('preservationDesc')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Craft Process */}
            <section className="py-24 px-4 md:px-12 bg-[#F4F1E8]">
                <div className="container mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] mb-6">
                            {locale === 'ar' ? 'عملية الحرفة' : 'The Craft Process'}
                        </h2>
                        <div className="w-24 h-0.5 bg-[#A65D57] mx-auto mb-8 opacity-50" />
                        <p className="text-lg text-gray-600 font-light">
                            {locale === 'ar'
                                ? 'تمر كل سجادة عبر أيدي العديد من الحرفيين على مدار أسابيع أو أشهر، وتتحول الألياف الطبيعية الخام إلى منسوجات عالية الجودة.'
                                : 'Each rug passes through the hands of multiple artisans over weeks or months, transforming raw natural fibers into heirloom-quality textiles'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {/* Step 1: Sourcing */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 shadow-sm group-hover:shadow-md transition-shadow">
                                <Image
                                    src="/assets/craft_sourcing.jpg"
                                    alt="Sourcing Materials"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 20vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-bold mb-4 shadow-sm">
                                1
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-2">{locale === 'ar' ? 'التوريد' : 'Sourcing'}</h3>
                            <p className="text-gray-500 font-light text-sm leading-relaxed">
                                {locale === 'ar' ? 'اختيار أجود أنواع الصوف والقطن والحرير من موردين أخلاقيين' : 'Selecting premium wool, cotton, and silk from ethical suppliers'}
                            </p>
                        </div>

                        {/* Step 2: Natural Dyeing */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 shadow-sm group-hover:shadow-md transition-shadow">
                                <Image
                                    src="/assets/craft_dyeing.jpg"
                                    alt="Natural Dyeing"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 20vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-bold mb-4 shadow-sm">
                                2
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-2">{locale === 'ar' ? 'الصباغة الطبيعية' : 'Natural Dyeing'}</h3>
                            <p className="text-gray-500 font-light text-sm leading-relaxed">
                                {locale === 'ar' ? 'الصباغة اليدوية بالنباتات والجذور والمعادن للحصول على لون غني' : 'Hand-dyeing with plants, roots, and minerals for rich color'}
                            </p>
                        </div>

                        {/* Step 3: Hand Weaving */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 shadow-sm group-hover:shadow-md transition-shadow">
                                <Image
                                    src="/assets/craft_weaving.jpg"
                                    alt="Hand Weaving"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 20vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-bold mb-4 shadow-sm">
                                3
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-2">{locale === 'ar' ? 'الحياكة اليدوية' : 'Hand Weaving'}</h3>
                            <p className="text-gray-500 font-light text-sm leading-relaxed">
                                {locale === 'ar' ? 'يبتكر الحرفيون المهرة أنماطًا معقدة على الأنوال التقليدية' : 'Master weavers create intricate patterns on traditional looms'}
                            </p>
                        </div>

                        {/* Step 4: Finishing */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 shadow-sm group-hover:shadow-md transition-shadow">
                                <Image
                                    src="/assets/craft_finishing.jpg"
                                    alt="Finishing"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 20vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-bold mb-4 shadow-sm">
                                4
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-2">{locale === 'ar' ? 'اللمسات الأخيرة' : 'Finishing'}</h3>
                            <p className="text-gray-500 font-light text-sm leading-relaxed">
                                {locale === 'ar' ? 'القص والغسيل واللمسات النهائية اليدوية للحصول على ملمس مثالي' : 'Trimming, washing, and hand-finishing for perfect texture'}
                            </p>
                        </div>

                        {/* Step 5: Quality Control */}
                        <div className="flex flex-col items-center text-center group">
                            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 shadow-sm group-hover:shadow-md transition-shadow">
                                <Image
                                    src="/assets/craft_quality.jpg"
                                    alt="Quality Control"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 20vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-[#A65D57] text-white flex items-center justify-center font-bold mb-4 shadow-sm">
                                5
                            </div>
                            <h3 className="font-serif text-xl text-[#3A2D28] mb-2">{locale === 'ar' ? 'مراقبة الجودة' : 'مراقبة الجودة'}</h3>
                            <p className="text-gray-500 font-light text-sm leading-relaxed">
                                {locale === 'ar' ? 'يضمن الفحص الدقيق معايير الجودة المتميزة' : 'Rigorous inspection ensures heirloom-quality standards'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Meet Our Artisans */}
            <section className="py-24 px-4 md:px-12 bg-white">
                <div className="container mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="font-serif text-4xl md:text-5xl text-[#3A2D28] mb-6">
                            {locale === 'ar' ? 'تعرف على حرفيينا' : 'Meet Our Artisans'}
                        </h2>
                        <div className="w-24 h-0.5 bg-[#A65D57] mx-auto mb-8 opacity-50" />
                        <p className="text-lg text-gray-600 font-light">
                            {locale === 'ar'
                                ? 'الحرفيون المهرة وراء كل قطعة من HandWeavely، كل منهم يجلب عقودًا من المعرفة والشغف لعملهم.'
                                : 'The master weavers behind every HandWeavely piece, each bringing decades of inherited knowledge and passion to their craft'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                        {/* Artisan 1: Amara Devi */}
                        <div className="group">
                            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 shadow-sm group-hover:shadow-lg transition-shadow">
                                <Image
                                    src="/assets/artisans/artisan_2.jpg"
                                    alt="Amara Devi"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-1">Amara Devi</h3>
                            <p className="text-[#A65D57] text-xs font-bold tracking-widest uppercase mb-4">
                                {locale === 'ar' ? 'كبير الحياكين - راجستان' : 'Master Weaver - Rajasthan'}
                            </p>
                            <p className="text-gray-500 font-light italic text-sm leading-relaxed">
                                {locale === 'ar'
                                    ? '"كل خيط يحمل حكمة جدتي وجدتها من قبلها."'
                                    : '"Each thread carries the wisdom of my grandmother and her grandmother before her."'}
                            </p>
                        </div>

                        {/* Artisan 2: Ravi Kumar */}
                        <div className="group">
                            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 shadow-sm group-hover:shadow-lg transition-shadow">
                                <Image
                                    src="/assets/artisans/artisan_1.jpg"
                                    alt="Ravi Kumar"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-1">Ravi Kumar</h3>
                            <p className="text-[#A65D57] text-xs font-bold tracking-widest uppercase mb-4">
                                {locale === 'ar' ? 'خبير صباغة - غوجارات' : 'Dye Master - Gujarat'}
                            </p>
                            <p className="text-gray-500 font-light italic text-sm leading-relaxed">
                                {locale === 'ar'
                                    ? '"الأرض توفر كل لون نحتاجه - الصبر يكشف عن جمالها."'
                                    : '"The earth provides every color we need—patience reveals their beauty."'}
                            </p>
                        </div>

                        {/* Artisan 3: Leila Mansouri */}
                        <div className="group">
                            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 shadow-sm group-hover:shadow-lg transition-shadow">
                                <Image
                                    src="/assets/artisans/artisan_3.jpg"
                                    alt="Leila Mansouri"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-1">Leila Mansouri</h3>
                            <p className="text-[#A65D57] text-xs font-bold tracking-widest uppercase mb-4">
                                {locale === 'ar' ? 'أخصائي ألياف - كشمير' : 'Fiber Specialist - Kashmir'}
                            </p>
                            <p className="text-gray-500 font-light italic text-sm leading-relaxed">
                                {locale === 'ar'
                                    ? '"تبدأ الجودة بمعرفة كل ليف عن كثب، كأصدقاء قدامى."'
                                    : '"Quality begins with knowing each fiber intimately, like old friends."'}
                            </p>
                        </div>

                        {/* Artisan 4: Hassan Ali */}
                        <div className="group">
                            <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-6 shadow-sm group-hover:shadow-lg transition-shadow">
                                <Image
                                    src="/assets/artisans/artisan_4.jpg"
                                    alt="Hassan Ali"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <h3 className="font-serif text-2xl text-[#3A2D28] mb-1">Hassan Ali</h3>
                            <p className="text-[#A65D57] text-xs font-bold tracking-widest uppercase mb-4">
                                {locale === 'ar' ? 'خبير اللمسات الأخيرة - الأناضول' : 'Finishing Master - Anatolia'}
                            </p>
                            <p className="text-gray-500 font-light italic text-sm leading-relaxed">
                                {locale === 'ar'
                                    ? '"اللمسة الأخيرة تحول العمل الجيد إلى فن خالد."'
                                    : '"The final touch transforms good work into timeless art."'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
