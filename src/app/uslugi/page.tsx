import Link from "next/link";
import { services } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "ВиК Услуги — Всички услуги | Варна",
    description: "Пълен списък с ВиК услуги във Варна: аварийна помощ, отпушване, смяна на тръби, монтаж, ремонти и проверка на инсталации.",
};

export default function ServicesPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-navy-light opacity-90" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                        Нашите услуги
                    </span>
                    <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                        ВиК Услуги във Варна
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Професионални решения за всякакви водопроводни и канализационни проблеми. Обслужваме цяла Варна, 24 часа в денонощието.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 lg:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
                        {services.map((service) => (
                            <Link
                                key={service.id}
                                href={`/uslugi/${service.slug}`}
                                className="card-hover group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-orange/20"
                            >
                                {/* Top accent */}
                                <div className="h-1.5 bg-gradient-to-r from-navy to-orange transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                                <div className="p-8">
                                    {/* Icon */}
                                    <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-orange/10 transition-colors duration-300">
                                        {service.icon}
                                    </div>

                                    {/* Title */}
                                    <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-navy mb-3 group-hover:text-orange transition-colors duration-300">
                                        {service.title}
                                    </h2>

                                    {/* Description */}
                                    <p className="text-gray-500 leading-relaxed mb-6">
                                        {service.shortDesc}
                                    </p>

                                    {/* Features preview */}
                                    <ul className="space-y-2 mb-6">
                                        {service.features.slice(0, 3).map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                                <svg className="w-4 h-4 text-orange shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* CTA */}
                                    <div className="flex items-center gap-2 text-orange font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                                        Научете повече
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-navy mb-4">
                        Не сте сигурни коя услуга ви трябва?
                    </h2>
                    <p className="text-gray-500 text-lg mb-8">
                        Обадете ни се и ще ви насочим безплатно. Нашите специалисти ще оценят ситуацията и ще предложат най-доброто решение.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="tel:+359988220674"
                            className="inline-flex items-center gap-2 bg-orange hover:bg-orange-hover text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-orange/30 active:scale-95"
                        >
                            📞 Обади се сега
                        </a>
                        <Link
                            href="/kontakti"
                            className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold px-8 py-4 rounded-2xl text-lg transition-all duration-300 active:scale-95"
                        >
                            ✉️ Изпрати запитване
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
