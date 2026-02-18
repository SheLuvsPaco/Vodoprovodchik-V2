import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesGrid() {
    return (
        <section className="py-20 lg:py-28 bg-white" id="services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                        Нашите услуги
                    </span>
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
                        Спукана тръба? Запушена мивка?
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        Решаваме всякакви ВиК проблеми бързо и професионално. Без излишни разходи, без скрити такси.
                    </p>
                    <div className="section-divider mx-auto mt-6" />
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            href={`/uslugi/${service.slug}`}
                            className="card-hover group bg-white border border-gray-100 rounded-2xl p-8 hover:border-orange/20 relative overflow-hidden"
                        >
                            {/* Hover gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="relative">
                                {/* Icon */}
                                <div className="w-14 h-14 bg-navy/5 rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:bg-orange/10 transition-colors duration-300">
                                    {service.icon}
                                </div>

                                {/* Title */}
                                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-navy mb-3 group-hover:text-orange transition-colors duration-300">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                    {service.shortDesc}
                                </p>

                                {/* Link arrow */}
                                <div className="flex items-center gap-2 text-orange text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                                    Научете повече
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All CTA */}
                <div className="text-center mt-12">
                    <Link
                        href="/uslugi"
                        className="inline-flex items-center gap-2 text-navy hover:text-orange font-semibold transition-colors duration-300 text-lg"
                    >
                        Вижте всички услуги
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
