import Link from "next/link";
import { services, getServiceBySlug } from "@/data/services";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);
    if (!service) return {};
    return {
        title: `${service.title} — ВиК Услуги Варна`,
        description: service.heroDesc,
    };
}

export default async function ServiceDetailPage({ params }: Props) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    // Get adjacent services for navigation
    const currentIndex = services.findIndex((s) => s.slug === slug);
    const prevService = currentIndex > 0 ? services[currentIndex - 1] : null;
    const nextService = currentIndex < services.length - 1 ? services[currentIndex + 1] : null;

    return (
        <>
            {/* Hero */}
            <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-navy-light opacity-90" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-navy-light/20 rounded-full blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-white/50 text-sm mb-8">
                        <Link href="/" className="hover:text-white transition-colors">Начало</Link>
                        <span>/</span>
                        <Link href="/uslugi" className="hover:text-white transition-colors">Услуги</Link>
                        <span>/</span>
                        <span className="text-white">{service.title}</span>
                    </nav>

                    <div className="max-w-3xl">
                        <div className="text-5xl mb-6">{service.icon}</div>
                        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                            {service.heroTitle}
                        </h1>
                        <p className="text-white/70 text-lg sm:text-xl mb-8 max-w-2xl">
                            {service.heroDesc}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="tel:+359988220674"
                                className="inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange-hover text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-orange/30 active:scale-95"
                            >
                                📞 Обади се сега
                            </a>
                            <Link
                                href="/kontakti"
                                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-2xl text-lg transition-all duration-300"
                            >
                                ✉️ Изпрати запитване
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Description */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
                        {/* Main Content */}
                        <div className="lg:col-span-3">
                            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy mb-6">
                                За тази услуга
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                {service.description}
                            </p>

                            {/* Features */}
                            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy mb-6">
                                Какво включва
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                                {service.features.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 hover:bg-orange/5 transition-colors duration-300"
                                    >
                                        <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span className="text-gray-700">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Process */}
                            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-navy mb-6">
                                Как протича процесът
                            </h3>
                            <div className="space-y-6">
                                {service.process.map((step) => (
                                    <div key={step.step} className="flex gap-5 group">
                                        <div className="shrink-0">
                                            <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center text-white font-bold font-[family-name:var(--font-heading)] group-hover:bg-orange transition-colors duration-300">
                                                {step.step}
                                            </div>
                                        </div>
                                        <div className="pt-1">
                                            <h4 className="font-[family-name:var(--font-heading)] font-bold text-navy text-lg mb-1">
                                                {step.title}
                                            </h4>
                                            <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-2">
                            {/* Contact Card */}
                            <div className="sticky top-28 space-y-6">
                                <div className="bg-navy rounded-2xl p-8 text-white">
                                    <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-4">
                                        Нуждаете се от помощ?
                                    </h3>
                                    <p className="text-white/70 mb-6">
                                        Обадете ни се за безплатна консултация и ценова оферта.
                                    </p>
                                    <a
                                        href="tel:+359988220674"
                                        className="flex items-center gap-3 bg-orange hover:bg-orange-hover text-white font-bold px-6 py-4 rounded-xl transition-all duration-300 justify-center mb-4"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        +359 98 822 0674
                                    </a>
                                    <Link
                                        href="/kontakti"
                                        className="flex items-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-all duration-300 justify-center text-sm"
                                    >
                                        ✉️ Изпрати запитване
                                    </Link>
                                </div>

                                {/* Trust signals */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h4 className="font-[family-name:var(--font-heading)] font-bold text-navy mb-4">
                                        Защо да изберете нас
                                    </h4>
                                    <ul className="space-y-3">
                                        {[
                                            "✅ Лицензирани специалисти",
                                            "⏱ Реакция до 60 минути",
                                            "💰 Без скрити такси",
                                            "🛡 Гаранция за работата",
                                            "🔧 Качествени материали",
                                        ].map((item) => (
                                            <li key={item} className="text-gray-600 text-sm">{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Working hours */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h4 className="font-[family-name:var(--font-heading)] font-bold text-navy mb-4">
                                        Работно време
                                    </h4>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex justify-between">
                                            <span>Понеделник – Неделя</span>
                                            <span className="font-semibold text-navy">00:00 – 24:00</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Спешни случаи</span>
                                            <span className="font-semibold text-orange">24/7</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Navigation between services */}
            <section className="bg-gray-50 py-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        {prevService ? (
                            <Link
                                href={`/uslugi/${prevService.slug}`}
                                className="flex items-center gap-3 text-navy hover:text-orange transition-colors duration-300 group"
                            >
                                <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                                </svg>
                                <div className="text-right">
                                    <span className="text-xs text-gray-400 block">Предишна</span>
                                    <span className="font-semibold">{prevService.title}</span>
                                </div>
                            </Link>
                        ) : <div />}

                        <Link
                            href="/uslugi"
                            className="text-gray-400 hover:text-navy transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                        </Link>

                        {nextService ? (
                            <Link
                                href={`/uslugi/${nextService.slug}`}
                                className="flex items-center gap-3 text-navy hover:text-orange transition-colors duration-300 group"
                            >
                                <div>
                                    <span className="text-xs text-gray-400 block">Следваща</span>
                                    <span className="font-semibold">{nextService.title}</span>
                                </div>
                                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        ) : <div />}
                    </div>
                </div>
            </section>
        </>
    );
}
